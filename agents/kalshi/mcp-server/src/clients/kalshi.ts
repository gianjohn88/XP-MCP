/**
 * Kalshi API Client
 * 
 * Reference: https://docs.kalshi.com/welcome
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface Market {
  ticker: string;
  event_ticker: string;
  market_type: 'binary' | 'scalar';
  title: string;
  subtitle: string;
  status: 'open' | 'closed' | 'settled';
  result: 'yes' | 'no' | 'void' | null;
  yes_bid: number;
  yes_ask: number;
  no_bid: number;
  no_ask: number;
  last_price: number;
  volume: number;
  volume_24h: number;
  open_interest: number;
  close_time: string;
  expiration_time: string;
}

export interface Event {
  event_ticker: string;
  series_ticker: string;
  title: string;
  sub_title: string;
  category: string;
  markets: Market[];
}

export interface Order {
  order_id: string;
  ticker: string;
  status: 'resting' | 'canceled' | 'executed' | 'pending';
  yes_price: number;
  no_price: number;
  action: 'buy' | 'sell';
  side: 'yes' | 'no';
  type: 'limit' | 'market';
  count: number;
  remaining_count: number;
  created_time: string;
}

export interface Position {
  ticker: string;
  event_ticker: string;
  market_title: string;
  position: number;
  market_exposure: number;
  realized_pnl: number;
}

export interface Fill {
  trade_id: string;
  ticker: string;
  order_id: string;
  side: 'yes' | 'no';
  action: 'buy' | 'sell';
  count: number;
  yes_price: number;
  created_time: string;
}

export interface Orderbook {
  ticker: string;
  yes: Array<[number, number]>;
  no: Array<[number, number]>;
}

export interface Portfolio {
  balance: number;
  available_balance: number;
  portfolio_value: number;
}

// ============ Client ============

export class KalshiClient extends BaseClient {
  constructor(apiKeyId?: string, privateKey?: string, demo = false) {
    super({ apiKeyId, privateKey, demo });
  }

  // ========== Markets ==========

  async getMarkets(params?: {
    limit?: number;
    cursor?: string;
    status?: 'open' | 'closed' | 'settled';
    event_ticker?: string;
    series_ticker?: string;
    tickers?: string;
  }): Promise<{ markets: Market[]; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/markets',
      params,
    });
  }

  async getMarket(ticker: string): Promise<{ market: Market }> {
    return this.request({
      method: 'GET',
      path: `/markets/${ticker}`,
    });
  }

  async getMarketOrderbook(params: {
    ticker: string;
    depth?: number;
  }): Promise<{ orderbook: Orderbook }> {
    return this.request({
      method: 'GET',
      path: `/markets/${params.ticker}/orderbook`,
      params: { depth: params.depth },
    });
  }

  async getMarketHistory(params: {
    ticker: string;
    limit?: number;
    min_ts?: number;
    max_ts?: number;
  }): Promise<{ history: Array<{ ts: number; yes_price: number; volume: number }> }> {
    return this.request({
      method: 'GET',
      path: `/markets/${params.ticker}/history`,
      params: {
        limit: params.limit,
        min_ts: params.min_ts,
        max_ts: params.max_ts,
      },
    });
  }

  // ========== Events ==========

  async getEvents(params?: {
    limit?: number;
    cursor?: string;
    status?: 'open' | 'closed' | 'settled';
    series_ticker?: string;
    with_nested_markets?: boolean;
  }): Promise<{ events: Event[]; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/events',
      params,
    });
  }

  async getEvent(params: {
    event_ticker: string;
    with_nested_markets?: boolean;
  }): Promise<{ event: Event }> {
    return this.request({
      method: 'GET',
      path: `/events/${params.event_ticker}`,
      params: { with_nested_markets: params.with_nested_markets },
    });
  }

  // ========== Series ==========

  async getSeries(): Promise<{ series: Array<{ ticker: string; title: string; category: string }> }> {
    return this.request({
      method: 'GET',
      path: '/series',
    });
  }

  async getSeriesDetails(ticker: string): Promise<{ series: { ticker: string; title: string; category: string } }> {
    return this.request({
      method: 'GET',
      path: `/series/${ticker}`,
    });
  }

  // ========== Orders (Authenticated) ==========

  async createOrder(params: {
    ticker: string;
    action: 'buy' | 'sell';
    side: 'yes' | 'no';
    type: 'limit' | 'market';
    count: number;
    yes_price?: number;
    no_price?: number;
    client_order_id?: string;
    expiration_ts?: number;
  }): Promise<{ order: Order }> {
    return this.request({
      method: 'POST',
      path: '/portfolio/orders',
      body: params,
      authenticated: true,
    });
  }

  async getOrder(orderId: string): Promise<{ order: Order }> {
    return this.request({
      method: 'GET',
      path: `/portfolio/orders/${orderId}`,
      authenticated: true,
    });
  }

  async getOrders(params?: {
    ticker?: string;
    status?: 'resting' | 'canceled' | 'executed';
    limit?: number;
    cursor?: string;
  }): Promise<{ orders: Order[]; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/portfolio/orders',
      params,
      authenticated: true,
    });
  }

  async cancelOrder(orderId: string): Promise<{ order: Order }> {
    return this.request({
      method: 'DELETE',
      path: `/portfolio/orders/${orderId}`,
      authenticated: true,
    });
  }

  async batchCreateOrders(orders: Array<{
    ticker: string;
    action: 'buy' | 'sell';
    side: 'yes' | 'no';
    type: 'limit' | 'market';
    count: number;
    yes_price?: number;
    no_price?: number;
  }>): Promise<{ orders: Order[] }> {
    return this.request({
      method: 'POST',
      path: '/portfolio/orders/batched',
      body: { orders },
      authenticated: true,
    });
  }

  async batchCancelOrders(orderIds: string[]): Promise<{ orders: Order[] }> {
    return this.request({
      method: 'DELETE',
      path: '/portfolio/orders/batched',
      body: { order_ids: orderIds },
      authenticated: true,
    });
  }

  // ========== Positions (Authenticated) ==========

  async getPositions(params?: {
    limit?: number;
    cursor?: string;
    ticker?: string;
    event_ticker?: string;
  }): Promise<{ positions: Position[]; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/portfolio/positions',
      params,
      authenticated: true,
    });
  }

  // ========== Portfolio (Authenticated) ==========

  async getBalance(): Promise<Portfolio> {
    return this.request({
      method: 'GET',
      path: '/portfolio/balance',
      authenticated: true,
    });
  }

  // ========== Fills (Authenticated) ==========

  async getFills(params?: {
    ticker?: string;
    order_id?: string;
    min_ts?: number;
    max_ts?: number;
    limit?: number;
    cursor?: string;
  }): Promise<{ fills: Fill[]; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/portfolio/fills',
      params,
      authenticated: true,
    });
  }

  // ========== Settlements (Authenticated) ==========

  async getSettlements(params?: {
    limit?: number;
    cursor?: string;
  }): Promise<{ settlements: Array<{ ticker: string; settled_price: number; settlement_time: string }>; cursor: string }> {
    return this.request({
      method: 'GET',
      path: '/portfolio/settlements',
      params,
      authenticated: true,
    });
  }

  // ========== Utility ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getMarkets({ limit: 1 });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
