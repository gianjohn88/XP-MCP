/**
 * Polymarket: WebSocket Real-Time Data
 * 
 * This example shows how to connect to Polymarket's WebSocket for real-time
 * orderbook updates and trade notifications.
 */

import WebSocket from "ws";

// ============ Configuration ============

const WS_URL = "wss://ws-subscriptions-clob.polymarket.com/ws";

interface OrderbookUpdate {
  event_type: "book";
  asset_id: string;
  market: string;
  bids: Array<{ price: string; size: string }>;
  asks: Array<{ price: string; size: string }>;
  timestamp: string;
  hash: string;
}

interface TradeUpdate {
  event_type: "trade";
  asset_id: string;
  market: string;
  side: "BUY" | "SELL";
  price: string;
  size: string;
  fee: string;
  timestamp: string;
}

interface PriceUpdate {
  event_type: "price_change";
  asset_id: string;
  market: string;
  price: string;
  timestamp: string;
}

type MarketUpdate = OrderbookUpdate | TradeUpdate | PriceUpdate;

// ============ WebSocket Client ============

class PolymarketWebSocket {
  private ws: WebSocket | null = null;
  private subscriptions: Set<string> = new Set();
  private reconnectAttempts = 0;
  private maxReconnects = 5;
  private pingInterval: NodeJS.Timeout | null = null;

  constructor(
    private onUpdate: (update: MarketUpdate) => void,
    private onError?: (error: Error) => void
  ) {}

  /**
   * Connect to the WebSocket server
   */
  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      console.log("Connecting to Polymarket WebSocket...");
      
      this.ws = new WebSocket(WS_URL);

      this.ws.on("open", () => {
        console.log("✅ WebSocket connected");
        this.reconnectAttempts = 0;
        this.startPing();
        
        // Resubscribe to previous subscriptions
        for (const tokenId of this.subscriptions) {
          this.subscribeToToken(tokenId);
        }
        
        resolve();
      });

      this.ws.on("message", (data: WebSocket.Data) => {
        try {
          const message = JSON.parse(data.toString());
          this.handleMessage(message);
        } catch (error) {
          console.error("Failed to parse message:", error);
        }
      });

      this.ws.on("error", (error) => {
        console.error("WebSocket error:", error);
        this.onError?.(error);
        reject(error);
      });

      this.ws.on("close", (code, reason) => {
        console.log(`WebSocket closed: ${code} - ${reason}`);
        this.stopPing();
        this.handleDisconnect();
      });
    });
  }

  /**
   * Subscribe to orderbook updates for a token
   */
  subscribeToToken(tokenId: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      console.warn("WebSocket not connected, queuing subscription");
      this.subscriptions.add(tokenId);
      return;
    }

    const message = {
      type: "subscribe",
      channel: "book",
      assets_ids: [tokenId],
    };

    this.ws.send(JSON.stringify(message));
    this.subscriptions.add(tokenId);
    console.log(`📡 Subscribed to token: ${tokenId.slice(0, 20)}...`);
  }

  /**
   * Subscribe to trade updates for a token
   */
  subscribeToTrades(tokenId: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return;
    }

    const message = {
      type: "subscribe",
      channel: "trades",
      assets_ids: [tokenId],
    };

    this.ws.send(JSON.stringify(message));
    console.log(`📡 Subscribed to trades: ${tokenId.slice(0, 20)}...`);
  }

  /**
   * Unsubscribe from a token
   */
  unsubscribe(tokenId: string): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return;
    }

    const message = {
      type: "unsubscribe",
      channel: "book",
      assets_ids: [tokenId],
    };

    this.ws.send(JSON.stringify(message));
    this.subscriptions.delete(tokenId);
    console.log(`🔕 Unsubscribed from: ${tokenId.slice(0, 20)}...`);
  }

  /**
   * Disconnect from WebSocket
   */
  disconnect(): void {
    this.stopPing();
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    console.log("WebSocket disconnected");
  }

  // ============ Private Methods ============

  private handleMessage(message: any): void {
    // Handle different message types
    if (message.event_type === "book") {
      this.onUpdate(message as OrderbookUpdate);
    } else if (message.event_type === "trade") {
      this.onUpdate(message as TradeUpdate);
    } else if (message.event_type === "price_change") {
      this.onUpdate(message as PriceUpdate);
    } else if (message.type === "subscribed") {
      console.log(`✅ Subscription confirmed: ${message.channel}`);
    } else if (message.type === "error") {
      console.error(`❌ Server error: ${message.message}`);
    }
  }

  private async handleDisconnect(): Promise<void> {
    if (this.reconnectAttempts >= this.maxReconnects) {
      console.error("Max reconnection attempts reached");
      this.onError?.(new Error("Max reconnection attempts reached"));
      return;
    }

    const delay = Math.pow(2, this.reconnectAttempts) * 1000;
    console.log(`Reconnecting in ${delay / 1000}s...`);
    
    this.reconnectAttempts++;
    
    await new Promise((r) => setTimeout(r, delay));
    
    try {
      await this.connect();
    } catch (error) {
      console.error("Reconnection failed:", error);
    }
  }

  private startPing(): void {
    // Send ping every 30 seconds to keep connection alive
    this.pingInterval = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.ping();
      }
    }, 30000);
  }

  private stopPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }
}

// ============ Usage Example ============

async function main() {
  console.log("=== Polymarket Real-Time Data ===\n");

  // Track latest prices
  const latestPrices: Map<string, { bid: string; ask: string }> = new Map();
  let updateCount = 0;

  // Create WebSocket client
  const client = new PolymarketWebSocket(
    (update) => {
      updateCount++;
      
      if (update.event_type === "book") {
        const book = update as OrderbookUpdate;
        const bestBid = book.bids[0]?.price || "0";
        const bestAsk = book.asks[0]?.price || "1";
        
        latestPrices.set(book.asset_id, { bid: bestBid, ask: bestAsk });
        
        console.log(`\n📊 Orderbook Update #${updateCount}`);
        console.log(`   Token: ${book.asset_id.slice(0, 20)}...`);
        console.log(`   Best Bid: ${(parseFloat(bestBid) * 100).toFixed(2)}¢`);
        console.log(`   Best Ask: ${(parseFloat(bestAsk) * 100).toFixed(2)}¢`);
        console.log(`   Spread: ${((parseFloat(bestAsk) - parseFloat(bestBid)) * 100).toFixed(2)}¢`);
        console.log(`   Bid Levels: ${book.bids.length}`);
        console.log(`   Ask Levels: ${book.asks.length}`);
      } else if (update.event_type === "trade") {
        const trade = update as TradeUpdate;
        console.log(`\n💰 Trade Executed #${updateCount}`);
        console.log(`   Side: ${trade.side}`);
        console.log(`   Price: ${(parseFloat(trade.price) * 100).toFixed(2)}¢`);
        console.log(`   Size: ${trade.size} shares`);
        console.log(`   Fee: $${trade.fee}`);
      } else if (update.event_type === "price_change") {
        const price = update as PriceUpdate;
        console.log(`\n📈 Price Change #${updateCount}`);
        console.log(`   New Price: ${(parseFloat(price.price) * 100).toFixed(2)}¢`);
      }
    },
    (error) => {
      console.error("WebSocket error:", error.message);
    }
  );

  try {
    // Connect to WebSocket
    await client.connect();

    // Example token ID (replace with actual token from market data)
    const TOKEN_ID = "71321045679252212594626385532706912750332728571942532289631379312455583992563";

    // Subscribe to orderbook updates
    client.subscribeToToken(TOKEN_ID);
    client.subscribeToTrades(TOKEN_ID);

    console.log("\n⏳ Listening for updates... (Press Ctrl+C to stop)\n");

    // Keep running until interrupted
    await new Promise((resolve) => {
      process.on("SIGINT", () => {
        console.log("\n\nShutting down...");
        client.disconnect();
        resolve(undefined);
      });
    });

  } catch (error) {
    console.error("Failed to connect:", error);
    process.exit(1);
  }
}

// Export for use as module
export { PolymarketWebSocket, MarketUpdate, OrderbookUpdate, TradeUpdate, PriceUpdate };

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}
