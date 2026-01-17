/**
 * Coinbase Exchange API Client
 * 
 * Reference: https://docs.cdp.coinbase.com/exchange/docs/welcome
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface Product {
  id: string;
  base_currency: string;
  quote_currency: string;
  base_min_size: string;
  base_max_size: string;
  quote_increment: string;
  base_increment: string;
  display_name: string;
  min_market_funds: string;
  max_market_funds: string;
  margin_enabled: boolean;
  post_only: boolean;
  limit_only: boolean;
  cancel_only: boolean;
  status: string;
  trading_disabled: boolean;
}

export interface OrderBook {
  sequence: number;
  bids: [string, string, number][];
  asks: [string, string, number][];
}

export interface Ticker {
  trade_id: number;
  price: string;
  size: string;
  time: string;
  bid: string;
  ask: string;
  volume: string;
}

export interface Trade {
  time: string;
  trade_id: number;
  price: string;
  size: string;
  side: string;
}

export interface Stats {
  open: string;
  high: string;
  low: string;
  last: string;
  volume: string;
  volume_30day: string;
}

export interface OrderRequest {
  product_id: string;
  side: 'buy' | 'sell';
  type: 'limit' | 'market' | 'stop';
  size?: string;
  price?: string;
  funds?: string;
  time_in_force?: string;
  cancel_after?: string;
  post_only?: boolean;
  client_oid?: string;
  stop?: string;
  stop_price?: string;
}

export interface Order {
  id: string;
  product_id: string;
  side: string;
  type: string;
  size: string;
  price: string;
  funds: string;
  status: string;
  settled: boolean;
  filled_size: string;
  executed_value: string;
  fill_fees: string;
  created_at: string;
  done_at: string;
  done_reason: string;
  time_in_force: string;
  post_only: boolean;
}

export interface Account {
  id: string;
  currency: string;
  balance: string;
  hold: string;
  available: string;
  profile_id: string;
  trading_enabled: boolean;
}

export interface Fill {
  trade_id: number;
  product_id: string;
  order_id: string;
  user_id: string;
  profile_id: string;
  liquidity: string;
  price: string;
  size: string;
  fee: string;
  created_at: string;
  side: string;
  settled: boolean;
}

// ============ Client ============

export class CoinbaseClient extends BaseClient {
  constructor(apiKey?: string, apiSecret?: string, passphrase?: string, sandbox = false) {
    super({ apiKey, apiSecret, passphrase, sandbox });
  }

  // ========== Public Endpoints ==========

  async getProducts(): Promise<Product[]> {
    return this.request({ path: '/products' });
  }

  async getProduct(productId: string): Promise<Product> {
    return this.request({ path: `/products/${productId}` });
  }

  async getProductBook(productId: string, level = 2): Promise<OrderBook> {
    return this.request({
      path: `/products/${productId}/book`,
      params: { level },
    });
  }

  async getProductTicker(productId: string): Promise<Ticker> {
    return this.request({ path: `/products/${productId}/ticker` });
  }

  async getProductTrades(productId: string, limit = 100): Promise<Trade[]> {
    return this.request({
      path: `/products/${productId}/trades`,
      params: { limit },
    });
  }

  async getProductCandles(params: {
    productId: string;
    granularity: number;
    start?: string;
    end?: string;
  }): Promise<number[][]> {
    return this.request({
      path: `/products/${params.productId}/candles`,
      params: {
        granularity: params.granularity,
        start: params.start,
        end: params.end,
      },
    });
  }

  async getProductStats(productId: string): Promise<Stats> {
    return this.request({ path: `/products/${productId}/stats` });
  }

  async getTime(): Promise<{ iso: string; epoch: number }> {
    return this.request({ path: '/time' });
  }

  // ========== Private Endpoints ==========

  async createOrder(params: OrderRequest): Promise<Order> {
    return this.request({
      method: 'POST',
      path: '/orders',
      body: params as unknown as Record<string, unknown>,
      signed: true,
    });
  }

  async cancelOrder(orderId: string): Promise<string> {
    return this.request({
      method: 'DELETE',
      path: `/orders/${orderId}`,
      signed: true,
    });
  }

  async cancelAllOrders(productId?: string): Promise<string[]> {
    return this.request({
      method: 'DELETE',
      path: '/orders',
      params: productId ? { product_id: productId } : {},
      signed: true,
    });
  }

  async getOrders(params?: {
    status?: string;
    product_id?: string;
    limit?: number;
  }): Promise<Order[]> {
    return this.request({
      path: '/orders',
      params: params || {},
      signed: true,
    });
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.request({
      path: `/orders/${orderId}`,
      signed: true,
    });
  }

  async getFills(params?: {
    product_id?: string;
    order_id?: string;
    limit?: number;
  }): Promise<Fill[]> {
    return this.request({
      path: '/fills',
      params: params || {},
      signed: true,
    });
  }

  async getAccounts(): Promise<Account[]> {
    return this.request({
      path: '/accounts',
      signed: true,
    });
  }

  async getAccount(accountId: string): Promise<Account> {
    return this.request({
      path: `/accounts/${accountId}`,
      signed: true,
    });
  }

  async getAccountHistory(accountId: string): Promise<Array<{
    id: string;
    created_at: string;
    amount: string;
    balance: string;
    type: string;
    details: Record<string, unknown>;
  }>> {
    return this.request({
      path: `/accounts/${accountId}/ledger`,
      signed: true,
    });
  }

  async getAccountHolds(accountId: string): Promise<Array<{
    id: string;
    created_at: string;
    amount: string;
    type: string;
    ref: string;
  }>> {
    return this.request({
      path: `/accounts/${accountId}/holds`,
      signed: true,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getTime();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
