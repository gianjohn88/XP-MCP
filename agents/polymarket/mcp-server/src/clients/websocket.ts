/**
 * WebSocket Client for Real-Time Data
 * 
 * Production features:
 * - Automatic reconnection with exponential backoff
 * - Heartbeat/ping-pong
 * - Subscription management
 * - Message buffering during reconnection
 * - Event-based API
 */

import { EventEmitter } from "events";
import { Logger } from "./logger.js";

// ============ Types ============

export interface WebSocketConfig {
  url: string;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  pingInterval?: number;
  pingTimeout?: number;
}

export interface Subscription {
  channel: string;
  assets: string[];
}

export type MessageHandler = (message: WebSocketMessage) => void;

export interface WebSocketMessage {
  event_type: string;
  asset_id?: string;
  market?: string;
  timestamp?: string;
  [key: string]: unknown;
}

export interface OrderbookUpdate extends WebSocketMessage {
  event_type: "book";
  asset_id: string;
  bids: Array<{ price: string; size: string }>;
  asks: Array<{ price: string; size: string }>;
  hash: string;
}

export interface TradeUpdate extends WebSocketMessage {
  event_type: "trade";
  asset_id: string;
  side: "BUY" | "SELL";
  price: string;
  size: string;
}

export interface PriceUpdate extends WebSocketMessage {
  event_type: "price_change";
  asset_id: string;
  price: string;
}

// ============ WebSocket Client ============

export class WebSocketClient extends EventEmitter {
  private ws: WebSocket | null = null;
  private subscriptions: Map<string, Subscription> = new Map();
  private reconnectAttempts = 0;
  private pingTimer: NodeJS.Timeout | null = null;
  private pongTimer: NodeJS.Timeout | null = null;
  private messageBuffer: WebSocketMessage[] = [];
  private isConnecting = false;
  private shouldReconnect = true;
  private logger: Logger;

  private readonly config: Required<WebSocketConfig>;

  constructor(config: WebSocketConfig, logger: Logger) {
    super();
    this.logger = logger.child("websocket");
    
    this.config = {
      url: config.url,
      reconnectInterval: config.reconnectInterval || 1000,
      maxReconnectAttempts: config.maxReconnectAttempts || 10,
      pingInterval: config.pingInterval || 30000,
      pingTimeout: config.pingTimeout || 10000,
    };
  }

  // ========== Connection Management ==========

  /**
   * Connect to WebSocket server
   */
  async connect(): Promise<void> {
    if (this.ws?.readyState === WebSocket.OPEN) {
      return;
    }

    if (this.isConnecting) {
      return new Promise((resolve, reject) => {
        this.once("connected", resolve);
        this.once("error", reject);
      });
    }

    this.isConnecting = true;
    this.shouldReconnect = true;

    return new Promise((resolve, reject) => {
      try {
        this.logger.info("Connecting to WebSocket", { url: this.config.url });
        
        // Note: In Node.js, you'd use 'ws' package. This is browser-compatible.
        // For production, use: import WebSocket from 'ws';
        this.ws = new WebSocket(this.config.url);

        this.ws.onopen = () => {
          this.isConnecting = false;
          this.reconnectAttempts = 0;
          this.logger.info("WebSocket connected");
          
          // Resubscribe to previous subscriptions
          this.resubscribe();
          
          // Start heartbeat
          this.startHeartbeat();
          
          // Flush buffered messages
          this.flushBuffer();
          
          this.emit("connected");
          resolve();
        };

        this.ws.onclose = (event) => {
          this.isConnecting = false;
          this.stopHeartbeat();
          this.logger.warn("WebSocket closed", { 
            code: event.code, 
            reason: event.reason 
          });
          
          this.emit("disconnected", { code: event.code, reason: event.reason });
          
          if (this.shouldReconnect) {
            this.scheduleReconnect();
          }
        };

        this.ws.onerror = (error) => {
          this.isConnecting = false;
          this.logger.error("WebSocket error", { error });
          this.emit("error", error);
          
          if (this.reconnectAttempts === 0) {
            reject(error);
          }
        };

        this.ws.onmessage = (event) => {
          this.handleMessage(event.data);
        };

      } catch (error) {
        this.isConnecting = false;
        reject(error);
      }
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    this.shouldReconnect = false;
    this.stopHeartbeat();
    
    if (this.ws) {
      this.ws.close(1000, "Client disconnect");
      this.ws = null;
    }
    
    this.subscriptions.clear();
    this.messageBuffer = [];
    this.logger.info("WebSocket disconnected");
  }

  /**
   * Check if connected
   */
  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  // ========== Subscriptions ==========

  /**
   * Subscribe to orderbook updates
   */
  subscribeOrderbook(tokenIds: string[]): void {
    this.subscribe("book", tokenIds);
  }

  /**
   * Subscribe to trade updates
   */
  subscribeTrades(tokenIds: string[]): void {
    this.subscribe("trades", tokenIds);
  }

  /**
   * Subscribe to price updates
   */
  subscribePrices(tokenIds: string[]): void {
    this.subscribe("price", tokenIds);
  }

  /**
   * Unsubscribe from a channel
   */
  unsubscribe(channel: string, tokenIds?: string[]): void {
    const key = this.getSubscriptionKey(channel, tokenIds || []);
    
    if (this.isConnected()) {
      this.send({
        type: "unsubscribe",
        channel,
        assets_ids: tokenIds,
      });
    }
    
    this.subscriptions.delete(key);
    this.logger.debug("Unsubscribed", { channel, tokenIds });
  }

  /**
   * Unsubscribe from all channels
   */
  unsubscribeAll(): void {
    for (const [key, sub] of this.subscriptions) {
      this.unsubscribe(sub.channel, sub.assets);
    }
    this.subscriptions.clear();
  }

  // ========== Private Methods ==========

  /**
   * Subscribe to a channel
   */
  private subscribe(channel: string, tokenIds: string[]): void {
    const key = this.getSubscriptionKey(channel, tokenIds);
    
    // Store subscription for reconnection
    this.subscriptions.set(key, { channel, assets: tokenIds });
    
    if (this.isConnected()) {
      this.send({
        type: "subscribe",
        channel,
        assets_ids: tokenIds,
      });
      this.logger.debug("Subscribed", { channel, tokenIds: tokenIds.length });
    } else {
      this.logger.debug("Queued subscription", { channel, tokenIds: tokenIds.length });
    }
  }

  /**
   * Resubscribe to all channels after reconnection
   */
  private resubscribe(): void {
    for (const [, sub] of this.subscriptions) {
      this.send({
        type: "subscribe",
        channel: sub.channel,
        assets_ids: sub.assets,
      });
    }
    
    if (this.subscriptions.size > 0) {
      this.logger.info("Resubscribed to channels", { 
        count: this.subscriptions.size 
      });
    }
  }

  /**
   * Handle incoming message
   */
  private handleMessage(data: string): void {
    try {
      const message = JSON.parse(data) as WebSocketMessage;
      
      // Handle different message types
      switch (message.event_type) {
        case "book":
          this.emit("orderbook", message as OrderbookUpdate);
          break;
        case "trade":
          this.emit("trade", message as TradeUpdate);
          break;
        case "price_change":
          this.emit("price", message as PriceUpdate);
          break;
        default:
          // Handle subscription confirmations, errors, etc.
          if ((message as any).type === "subscribed") {
            this.logger.debug("Subscription confirmed", { 
              channel: (message as any).channel 
            });
          } else if ((message as any).type === "error") {
            this.logger.error("Server error", { message });
            this.emit("error", new Error((message as any).message || "Unknown error"));
          }
      }
      
      // Emit raw message for custom handling
      this.emit("message", message);
      
    } catch (error) {
      this.logger.error("Failed to parse message", { data, error });
    }
  }

  /**
   * Send a message
   */
  private send(message: Record<string, unknown>): void {
    if (this.isConnected()) {
      this.ws!.send(JSON.stringify(message));
    } else {
      // Buffer message for later
      this.messageBuffer.push(message as WebSocketMessage);
    }
  }

  /**
   * Flush buffered messages
   */
  private flushBuffer(): void {
    while (this.messageBuffer.length > 0 && this.isConnected()) {
      const message = this.messageBuffer.shift()!;
      this.ws!.send(JSON.stringify(message));
    }
  }

  /**
   * Schedule reconnection
   */
  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      this.logger.error("Max reconnection attempts reached");
      this.emit("max_reconnects");
      return;
    }

    const delay = Math.min(
      this.config.reconnectInterval * Math.pow(2, this.reconnectAttempts),
      30000 // Max 30 seconds
    );

    this.reconnectAttempts++;
    
    this.logger.info("Scheduling reconnection", { 
      attempt: this.reconnectAttempts,
      delay 
    });

    setTimeout(() => {
      if (this.shouldReconnect) {
        this.connect().catch((error) => {
          this.logger.error("Reconnection failed", { error });
        });
      }
    }, delay);
  }

  /**
   * Start heartbeat
   */
  private startHeartbeat(): void {
    this.stopHeartbeat();
    
    this.pingTimer = setInterval(() => {
      if (this.isConnected()) {
        // Send ping
        this.ws!.send(JSON.stringify({ type: "ping" }));
        
        // Set pong timeout
        this.pongTimer = setTimeout(() => {
          this.logger.warn("Pong timeout, reconnecting");
          this.ws?.close();
        }, this.config.pingTimeout);
      }
    }, this.config.pingInterval);
  }

  /**
   * Stop heartbeat
   */
  private stopHeartbeat(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
    if (this.pongTimer) {
      clearTimeout(this.pongTimer);
      this.pongTimer = null;
    }
  }

  /**
   * Generate subscription key
   */
  private getSubscriptionKey(channel: string, tokenIds: string[]): string {
    return `${channel}:${tokenIds.sort().join(",")}`;
  }

  // ========== Statistics ==========

  /**
   * Get connection statistics
   */
  getStats(): {
    connected: boolean;
    subscriptions: number;
    reconnectAttempts: number;
    bufferedMessages: number;
  } {
    return {
      connected: this.isConnected(),
      subscriptions: this.subscriptions.size,
      reconnectAttempts: this.reconnectAttempts,
      bufferedMessages: this.messageBuffer.length,
    };
  }
}
