/**
 * OKX V5 API Client
 * 
 * Reference: https://www.okx.com/docs-v5/en/
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export type InstType = 'SPOT' | 'MARGIN' | 'SWAP' | 'FUTURES' | 'OPTION';

export interface Instrument {
  instType: string;
  instId: string;
  uly: string;
  baseCcy: string;
  quoteCcy: string;
  settleCcy: string;
  ctVal: string;
  ctMult: string;
  ctType: string;
  lever: string;
  tickSz: string;
  lotSz: string;
  minSz: string;
  state: string;
}

export interface Ticker {
  instType: string;
  instId: string;
  last: string;
  lastSz: string;
  askPx: string;
  askSz: string;
  bidPx: string;
  bidSz: string;
  open24h: string;
  high24h: string;
  low24h: string;
  volCcy24h: string;
  vol24h: string;
  ts: string;
}

export interface OrderBook {
  asks: [string, string, string, string][];
  bids: [string, string, string, string][];
  ts: string;
}

export interface Trade {
  instId: string;
  tradeId: string;
  px: string;
  sz: string;
  side: string;
  ts: string;
}

export interface OrderRequest {
  instId: string;
  tdMode: 'cash' | 'isolated' | 'cross';
  side: 'buy' | 'sell';
  ordType: 'market' | 'limit' | 'post_only' | 'fok' | 'ioc';
  sz: string;
  px?: string;
  posSide?: string;
  reduceOnly?: boolean;
  tgtCcy?: string;
  clOrdId?: string;
}

export interface Order {
  instType: string;
  instId: string;
  ordId: string;
  clOrdId: string;
  px: string;
  sz: string;
  ordType: string;
  side: string;
  posSide: string;
  tdMode: string;
  fillPx: string;
  fillSz: string;
  avgPx: string;
  state: string;
  lever: string;
  fee: string;
  feeCcy: string;
  pnl: string;
  cTime: string;
  uTime: string;
}

export interface Position {
  instType: string;
  instId: string;
  mgnMode: string;
  posId: string;
  posSide: string;
  pos: string;
  availPos: string;
  avgPx: string;
  upl: string;
  uplRatio: string;
  lever: string;
  liqPx: string;
  markPx: string;
  margin: string;
  mgnRatio: string;
}

export interface Balance {
  totalEq: string;
  details: Array<{
    ccy: string;
    eq: string;
    cashBal: string;
    availBal: string;
    frozenBal: string;
    upl: string;
  }>;
}

// ============ Client ============

export class OKXClient extends BaseClient {
  constructor(apiKey?: string, secretKey?: string, passphrase?: string, demo = false) {
    super({ apiKey, secretKey, passphrase, demo });
  }

  // ========== Public Endpoints ==========

  async getInstruments(instType: InstType, instId?: string): Promise<Instrument[]> {
    return this.request({
      path: '/api/v5/public/instruments',
      params: { instType, instId },
    });
  }

  async getOrderBook(instId: string, sz = 20): Promise<OrderBook[]> {
    return this.request({
      path: '/api/v5/market/books',
      params: { instId, sz },
    });
  }

  async getTicker(instId: string): Promise<Ticker[]> {
    return this.request({
      path: '/api/v5/market/ticker',
      params: { instId },
    });
  }

  async getTickers(instType: InstType): Promise<Ticker[]> {
    return this.request({
      path: '/api/v5/market/tickers',
      params: { instType },
    });
  }

  async getTrades(instId: string, limit = 100): Promise<Trade[]> {
    return this.request({
      path: '/api/v5/market/trades',
      params: { instId, limit },
    });
  }

  async getCandles(params: {
    instId: string;
    bar?: string;
    after?: string;
    before?: string;
    limit?: number;
  }): Promise<string[][]> {
    return this.request({
      path: '/api/v5/market/candles',
      params,
    });
  }

  async getFundingRate(instId: string): Promise<Array<{
    instId: string;
    fundingRate: string;
    nextFundingRate: string;
    fundingTime: string;
  }>> {
    return this.request({
      path: '/api/v5/public/funding-rate',
      params: { instId },
    });
  }

  async getTime(): Promise<Array<{ ts: string }>> {
    return this.request({ path: '/api/v5/public/time' });
  }

  // ========== Private Endpoints ==========

  async createOrder(params: OrderRequest): Promise<Array<{ ordId: string; clOrdId: string }>> {
    return this.request({
      method: 'POST',
      path: '/api/v5/trade/order',
      body: params as unknown as Record<string, unknown>,
      signed: true,
    });
  }

  async cancelOrder(instId: string, ordId?: string, clOrdId?: string): Promise<Array<{ ordId: string; clOrdId: string }>> {
    return this.request({
      method: 'POST',
      path: '/api/v5/trade/cancel-order',
      body: { instId, ordId, clOrdId },
      signed: true,
    });
  }

  async cancelAllOrders(instType?: InstType, instId?: string): Promise<Array<{ ordId: string }>> {
    return this.request({
      method: 'POST',
      path: '/api/v5/trade/cancel-batch-orders',
      body: { instType, instId },
      signed: true,
    });
  }

  async amendOrder(params: {
    instId: string;
    ordId?: string;
    clOrdId?: string;
    newSz?: string;
    newPx?: string;
  }): Promise<Array<{ ordId: string; clOrdId: string }>> {
    return this.request({
      method: 'POST',
      path: '/api/v5/trade/amend-order',
      body: params,
      signed: true,
    });
  }

  async getOrder(instId: string, ordId?: string, clOrdId?: string): Promise<Order[]> {
    return this.request({
      path: '/api/v5/trade/order',
      params: { instId, ordId, clOrdId },
      signed: true,
    });
  }

  async getOpenOrders(params?: {
    instType?: InstType;
    instId?: string;
    ordType?: string;
  }): Promise<Order[]> {
    return this.request({
      path: '/api/v5/trade/orders-pending',
      params: params || {},
      signed: true,
    });
  }

  async getOrderHistory(params?: {
    instType?: InstType;
    instId?: string;
    limit?: number;
  }): Promise<Order[]> {
    return this.request({
      path: '/api/v5/trade/orders-history',
      params: params || {},
      signed: true,
    });
  }

  async getBalance(ccy?: string): Promise<Balance[]> {
    return this.request({
      path: '/api/v5/account/balance',
      params: ccy ? { ccy } : {},
      signed: true,
    });
  }

  async getPositions(params?: {
    instType?: InstType;
    instId?: string;
  }): Promise<Position[]> {
    return this.request({
      path: '/api/v5/account/positions',
      params: params || {},
      signed: true,
    });
  }

  async setLeverage(params: {
    instId: string;
    lever: string;
    mgnMode: 'isolated' | 'cross';
    posSide?: string;
  }): Promise<Array<{ lever: string; mgnMode: string; instId: string }>> {
    return this.request({
      method: 'POST',
      path: '/api/v5/account/set-leverage',
      body: params,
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
