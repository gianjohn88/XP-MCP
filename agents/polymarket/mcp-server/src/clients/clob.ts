/**
 * CLOB API Client
 * 
 * Central Limit Order Book - trading, orderbooks, prices.
 * Base URL: https://clob.polymarket.com
 */

import { BaseClient, ClientConfig, AuthConfig } from "./base.js";
import { Cache } from "./cache.js";
import { RateLimiter } from "./rate-limiter.js";
import { Logger } from "./logger.js";
import { ValidationError } from "./errors.js";

// ============ Types ============

export interface PriceLevel {
  price: string;
  size: string;
}

export interface Orderbook {
  market: string;
  asset_id: string;
  bids: PriceLevel[];
  asks: PriceLevel[];
  timestamp: string;
  hash: string;
}

export interface FormattedOrderbook extends Orderbook {
  spread: number;
  spreadPercent: number;
  midpoint: number;
  bestBid: number | null;
  bestAsk: number | null;
  totalBidLiquidity: number;
  totalAskLiquidity: number;
}

export interface Price {
  price: string;
  side: string;
  size: string;
}

export interface Midpoint {
  mid: string;
  price: string;
}

export interface Spread {
  spread: string;
  bid: string;
  ask: string;
}

export interface LastTrade {
  price: string;
  size: string;
  side: string;
  timestamp: string;
}

export interface Order {
  id: string;
  market: string;
  asset_id: string;
  side: "BUY" | "SELL";
  type: "LIMIT" | "MARKET";
  original_size: string;
  size_matched: string;
  price: string;
  status: "OPEN" | "FILLED" | "CANCELED" | "EXPIRED";
  created_at: string;
  expiration: number;
  associate_trades: Trade[];
}

export interface Trade {
  id: string;
  market: string;
  asset_id: string;
  side: "BUY" | "SELL";
  price: string;
  size: string;
  fee: string;
  match_time: string;
  status: "MATCHED" | "MINED" | "CONFIRMED";
  owner: string;
  maker_address: string;
  transaction_hash?: string;
}

export interface CreateOrderParams {
  token_id: string;
  side: "BUY" | "SELL";
  size: number;
  price: number;
  type?: "LIMIT" | "MARKET";
  time_in_force?: "GTC" | "GTD" | "IOC" | "FOK";
  expiration?: number;
}

export interface GetOrdersParams {
  market?: string;
  status?: string;
  limit?: number;
  offset?: number;
}

export interface GetTradesParams {
  market?: string;
  limit?: number;
  offset?: number;
  before?: string;
  after?: string;
}

export interface SamplingMarket {
  condition_id: string;
  tokens: {
    token_id: string;
    outcome: string;
  }[];
}

// ============ Client ============

export class ClobClient extends BaseClient {
  constructor(
    config: ClientConfig,
    auth: AuthConfig | undefined,
    cache: Cache,
    rateLimiter: RateLimiter,
    logger: Logger
  ) {
    super(config, auth, cache, rateLimiter, logger, "clob");
  }

  // ========== Orderbook ==========

  /**
   * Get orderbook for a token
   */
  async getOrderbook(tokenId: string): Promise<FormattedOrderbook> {
    const response = await this.request<Orderbook>({
      path: "/book",
      params: { token_id: tokenId },
      cacheTtl: 5000, // 5 seconds for orderbook
    });

    return this.formatOrderbook(response);
  }

  /**
   * Get orderbooks for multiple tokens
   */
  async getOrderbooks(tokenIds: string[]): Promise<FormattedOrderbook[]> {
    const results = await Promise.all(
      tokenIds.map(id => this.getOrderbook(id))
    );
    return results;
  }

  // ========== Prices ==========

  /**
   * Get execution price for a trade
   */
  async getPrice(
    tokenId: string,
    side: "BUY" | "SELL",
    size: number
  ): Promise<{ price: number; total: number }> {
    const response = await this.request<Price>({
      path: "/price",
      params: { token_id: tokenId, side, size },
      cacheTtl: 5000,
    });

    const price = parseFloat(response.price);
    return {
      price,
      total: price * size,
    };
  }

  /**
   * Get prices for multiple tokens
   */
  async getPrices(tokenIds: string[]): Promise<Record<string, Midpoint>> {
    const results: Record<string, Midpoint> = {};
    
    await Promise.all(
      tokenIds.map(async (id) => {
        results[id] = await this.getMidpoint(id);
      })
    );

    return results;
  }

  /**
   * Get midpoint price
   */
  async getMidpoint(tokenId: string): Promise<Midpoint> {
    return this.request<Midpoint>({
      path: "/midpoint",
      params: { token_id: tokenId },
      cacheTtl: 5000,
    });
  }

  /**
   * Get midpoints for multiple tokens
   */
  async getMidpoints(tokenIds: string[]): Promise<Record<string, Midpoint>> {
    const results: Record<string, Midpoint> = {};
    
    await Promise.all(
      tokenIds.map(async (id) => {
        results[id] = await this.getMidpoint(id);
      })
    );

    return results;
  }

  /**
   * Get spread
   */
  async getSpread(tokenId: string): Promise<Spread> {
    return this.request<Spread>({
      path: "/spread",
      params: { token_id: tokenId },
      cacheTtl: 5000,
    });
  }

  /**
   * Get spreads for multiple tokens
   */
  async getSpreads(tokenIds: string[]): Promise<Record<string, Spread>> {
    const results: Record<string, Spread> = {};
    
    await Promise.all(
      tokenIds.map(async (id) => {
        results[id] = await this.getSpread(id);
      })
    );

    return results;
  }

  /**
   * Get last trade
   */
  async getLastTrade(tokenId: string): Promise<LastTrade> {
    return this.request<LastTrade>({
      path: "/last-trade",
      params: { token_id: tokenId },
      cacheTtl: 5000,
    });
  }

  /**
   * Get last trades for multiple tokens
   */
  async getLastTrades(tokenIds: string[]): Promise<Record<string, LastTrade>> {
    const results: Record<string, LastTrade> = {};
    
    await Promise.all(
      tokenIds.map(async (id) => {
        results[id] = await this.getLastTrade(id);
      })
    );

    return results;
  }

  // ========== Market Info ==========

  /**
   * Get tick size for a token
   */
  async getTickSize(tokenId: string): Promise<{ tick_size: string }> {
    return this.request({
      path: "/tick-size",
      params: { token_id: tokenId },
      cacheTtl: 300000, // 5 minutes
    });
  }

  /**
   * Get neg risk status
   */
  async getNegRisk(tokenId: string): Promise<{ neg_risk: boolean }> {
    return this.request({
      path: "/neg-risk",
      params: { token_id: tokenId },
      cacheTtl: 300000,
    });
  }

  /**
   * Get sampling markets
   */
  async getSamplingMarkets(): Promise<SamplingMarket[]> {
    return this.request({
      path: "/sampling-markets",
      cacheTtl: 60000,
    });
  }

  /**
   * Get simplified sampling markets
   */
  async getSamplingSimplifiedMarkets(): Promise<SamplingMarket[]> {
    return this.request({
      path: "/sampling-simplified-markets",
      cacheTtl: 60000,
    });
  }

  // ========== Trading (Authenticated) ==========

  /**
   * Create an order (unsigned)
   */
  async createOrder(params: CreateOrderParams): Promise<Order> {
    // Validate params
    this.validateOrderParams(params);

    return this.request<Order>({
      method: "POST",
      path: "/order",
      body: {
        tokenID: params.token_id,
        side: params.side,
        size: params.size,
        price: params.price,
        type: params.type || "LIMIT",
        timeInForce: params.time_in_force || "GTC",
        expiration: params.expiration,
      },
      auth: true,
      cache: false,
    });
  }

  /**
   * Post a signed order
   */
  async postOrder(order: unknown): Promise<{ orderID: string; status: string }> {
    return this.request({
      method: "POST",
      path: "/order",
      body: order,
      auth: true,
      cache: false,
    });
  }

  /**
   * Cancel an order
   */
  async cancelOrder(orderId: string): Promise<{ success: boolean }> {
    return this.request({
      method: "DELETE",
      path: `/order/${orderId}`,
      auth: true,
      cache: false,
    });
  }

  /**
   * Cancel multiple orders
   */
  async cancelOrders(orderIds: string[]): Promise<{ success: boolean; canceled: string[] }> {
    const results = await Promise.all(
      orderIds.map(id => this.cancelOrder(id).catch(() => ({ success: false })))
    );

    const canceled = orderIds.filter((_, i) => results[i].success);
    return { success: canceled.length === orderIds.length, canceled };
  }

  /**
   * Cancel all orders for a market
   */
  async cancelAll(marketId?: string): Promise<{ success: boolean; canceled: number }> {
    return this.request({
      method: "DELETE",
      path: "/orders",
      params: marketId ? { market: marketId } : undefined,
      auth: true,
      cache: false,
    });
  }

  /**
   * Get a specific order
   */
  async getOrder(orderId: string): Promise<Order> {
    return this.request({
      path: `/order/${orderId}`,
      auth: true,
      cache: false,
    });
  }

  /**
   * Get orders with filters
   */
  async getOrders(params: GetOrdersParams = {}): Promise<Order[]> {
    return this.request({
      path: "/orders",
      params: {
        market: params.market,
        status: params.status,
        limit: params.limit || 100,
        offset: params.offset,
      },
      auth: true,
      cache: false,
    });
  }

  /**
   * Get trades with filters
   */
  async getTrades(params: GetTradesParams = {}): Promise<Trade[]> {
    return this.request({
      path: "/trades",
      params: {
        market: params.market,
        limit: params.limit || 100,
        offset: params.offset,
        before: params.before,
        after: params.after,
      },
      auth: true,
      cache: false,
    });
  }

  // ========== Utility ==========

  /**
   * Get server time
   */
  async getServerTime(): Promise<{ timestamp: number }> {
    return this.request({
      path: "/time",
      cache: false,
    });
  }

  // ========== Helpers ==========

  /**
   * Validate order parameters
   */
  private validateOrderParams(params: CreateOrderParams): void {
    if (params.price <= 0 || params.price >= 1) {
      throw new ValidationError("Price must be between 0 and 1", { price: params.price });
    }
    if (params.size <= 0) {
      throw new ValidationError("Size must be positive", { size: params.size });
    }
    if (!["BUY", "SELL"].includes(params.side)) {
      throw new ValidationError("Side must be BUY or SELL", { side: params.side });
    }
  }

  /**
   * Format orderbook with computed fields
   */
  private formatOrderbook(orderbook: Orderbook): FormattedOrderbook {
    const bestBid = orderbook.bids[0] ? parseFloat(orderbook.bids[0].price) : null;
    const bestAsk = orderbook.asks[0] ? parseFloat(orderbook.asks[0].price) : null;
    
    let spread = 0;
    let spreadPercent = 0;
    let midpoint = 0;

    if (bestBid !== null && bestAsk !== null) {
      spread = bestAsk - bestBid;
      midpoint = (bestBid + bestAsk) / 2;
      spreadPercent = midpoint > 0 ? (spread / midpoint) * 100 : 0;
    }

    const totalBidLiquidity = orderbook.bids.reduce(
      (sum, level) => sum + parseFloat(level.size),
      0
    );
    const totalAskLiquidity = orderbook.asks.reduce(
      (sum, level) => sum + parseFloat(level.size),
      0
    );

    return {
      ...orderbook,
      bestBid,
      bestAsk,
      spread,
      spreadPercent,
      midpoint,
      totalBidLiquidity,
      totalAskLiquidity,
    };
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getServerTime();
      return { status: "healthy", latency: Date.now() - start };
    } catch {
      return { status: "unhealthy", latency: Date.now() - start };
    }
  }
}
