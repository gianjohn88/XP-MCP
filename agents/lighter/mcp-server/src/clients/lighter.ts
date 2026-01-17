/**
 * Lighter API Client
 */

import { BaseClient, ClientConfig } from "./base.js";

export interface Market {
  id: string;
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  status: string;
  tickSize: string;
  minOrderSize: string;
}

export interface Order {
  id: string;
  marketId: string;
  side: 'buy' | 'sell';
  type: 'limit' | 'market';
  price: string;
  size: string;
  status: string;
  createdAt: string;
}

export interface Orderbook {
  marketId: string;
  bids: Array<[string, string]>;
  asks: Array<[string, string]>;
  timestamp: number;
}

export class LighterClient extends BaseClient {
  constructor(address?: string, privateKey?: string, testnet = false) {
    super({ address, privateKey, testnet });
  }

  // Markets
  async getMarkets(): Promise<Market[]> {
    return this.request({ method: 'GET', path: '/v1/markets' });
  }

  async getMarket(marketId: string): Promise<Market> {
    return this.request({ method: 'GET', path: `/v1/markets/${marketId}` });
  }

  async getOrderbook(params: { marketId: string; depth?: number }): Promise<Orderbook> {
    return this.request({
      method: 'GET',
      path: `/v1/markets/${params.marketId}/orderbook`,
      params: { depth: params.depth },
    });
  }

  async getTrades(params: { marketId: string; limit?: number }): Promise<Array<{
    id: string;
    price: string;
    size: string;
    side: string;
    timestamp: string;
  }>> {
    return this.request({
      method: 'GET',
      path: `/v1/markets/${params.marketId}/trades`,
      params: { limit: params.limit },
    });
  }

  async getCandles(params: {
    marketId: string;
    interval: string;
    limit?: number;
  }): Promise<Array<{
    timestamp: number;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }>> {
    return this.request({
      method: 'GET',
      path: `/v1/markets/${params.marketId}/candles`,
      params: { interval: params.interval, limit: params.limit },
    });
  }

  // Orders
  async createOrder(params: {
    marketId: string;
    side: 'buy' | 'sell';
    type: 'limit' | 'market';
    price?: string;
    size: string;
    timeInForce?: string;
  }): Promise<Order> {
    return this.request({
      method: 'POST',
      path: '/v1/orders',
      body: params,
      authenticated: true,
    });
  }

  async cancelOrder(orderId: string): Promise<{ success: boolean }> {
    return this.request({
      method: 'DELETE',
      path: `/v1/orders/${orderId}`,
      authenticated: true,
    });
  }

  async getOrders(params?: {
    marketId?: string;
    status?: string;
  }): Promise<Order[]> {
    return this.request({
      method: 'GET',
      path: '/v1/orders',
      params,
      authenticated: true,
    });
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.request({
      method: 'GET',
      path: `/v1/orders/${orderId}`,
      authenticated: true,
    });
  }

  // Account
  async getAccount(): Promise<{
    address: string;
    totalEquity: string;
    availableBalance: string;
  }> {
    return this.request({
      method: 'GET',
      path: '/v1/account',
      authenticated: true,
    });
  }

  async getPositions(): Promise<Array<{
    marketId: string;
    side: string;
    size: string;
    entryPrice: string;
    unrealizedPnl: string;
  }>> {
    return this.request({
      method: 'GET',
      path: '/v1/account/positions',
      authenticated: true,
    });
  }

  async getBalances(): Promise<Array<{
    asset: string;
    available: string;
    locked: string;
  }>> {
    return this.request({
      method: 'GET',
      path: '/v1/account/balances',
      authenticated: true,
    });
  }

  async getFills(params?: {
    marketId?: string;
    limit?: number;
  }): Promise<Array<{
    id: string;
    orderId: string;
    price: string;
    size: string;
    side: string;
    fee: string;
    timestamp: string;
  }>> {
    return this.request({
      method: 'GET',
      path: '/v1/account/fills',
      params,
      authenticated: true,
    });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getMarkets();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
