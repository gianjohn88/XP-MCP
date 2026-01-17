/**
 * Binance Spot API Client
 * 
 * Reference: https://developers.binance.com/docs/binance-spot-api-docs/rest-api
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface ExchangeInfo {
  timezone: string;
  serverTime: number;
  rateLimits: Array<{
    rateLimitType: string;
    interval: string;
    intervalNum: number;
    limit: number;
  }>;
  symbols: SymbolInfo[];
}

export interface SymbolInfo {
  symbol: string;
  status: string;
  baseAsset: string;
  quoteAsset: string;
  baseAssetPrecision: number;
  quoteAssetPrecision: number;
  orderTypes: string[];
  filters: Array<Record<string, unknown>>;
}

export interface OrderBook {
  lastUpdateId: number;
  bids: [string, string][];
  asks: [string, string][];
}

export interface Trade {
  id: number;
  price: string;
  qty: string;
  quoteQty: string;
  time: number;
  isBuyerMaker: boolean;
  isBestMatch: boolean;
}

export interface Ticker24h {
  symbol: string;
  priceChange: string;
  priceChangePercent: string;
  weightedAvgPrice: string;
  lastPrice: string;
  bidPrice: string;
  askPrice: string;
  openPrice: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
  openTime: number;
  closeTime: number;
  count: number;
}

export interface TickerPrice {
  symbol: string;
  price: string;
}

export interface OrderRequest {
  symbol: string;
  side: 'BUY' | 'SELL';
  type: string;
  timeInForce?: string;
  quantity?: string;
  quoteOrderQty?: string;
  price?: string;
  newClientOrderId?: string;
  stopPrice?: string;
  newOrderRespType?: string;
}

export interface OrderResponse {
  symbol: string;
  orderId: number;
  orderListId: number;
  clientOrderId: string;
  transactTime: number;
  price: string;
  origQty: string;
  executedQty: string;
  cummulativeQuoteQty: string;
  status: string;
  timeInForce: string;
  type: string;
  side: string;
  fills?: Array<{
    price: string;
    qty: string;
    commission: string;
    commissionAsset: string;
  }>;
}

export interface AccountInfo {
  makerCommission: number;
  takerCommission: number;
  canTrade: boolean;
  canWithdraw: boolean;
  canDeposit: boolean;
  updateTime: number;
  accountType: string;
  balances: Array<{
    asset: string;
    free: string;
    locked: string;
  }>;
}

export interface MyTrade {
  symbol: string;
  id: number;
  orderId: number;
  price: string;
  qty: string;
  quoteQty: string;
  commission: string;
  commissionAsset: string;
  time: number;
  isBuyer: boolean;
  isMaker: boolean;
  isBestMatch: boolean;
}

// ============ Client ============

export class BinanceClient extends BaseClient {
  constructor(apiKey?: string, secretKey?: string, testnet = false) {
    super({ apiKey, secretKey, testnet });
  }

  // ========== Public Endpoints ==========

  async ping(): Promise<{}> {
    return this.request({ path: '/api/v3/ping' });
  }

  async getServerTime(): Promise<{ serverTime: number }> {
    return this.request({ path: '/api/v3/time' });
  }

  async getExchangeInfo(symbol?: string): Promise<ExchangeInfo> {
    return this.request({
      path: '/api/v3/exchangeInfo',
      params: symbol ? { symbol } : {},
    });
  }

  async getOrderBook(symbol: string, limit = 100): Promise<OrderBook> {
    return this.request({
      path: '/api/v3/depth',
      params: { symbol, limit },
    });
  }

  async getTrades(symbol: string, limit = 500): Promise<Trade[]> {
    return this.request({
      path: '/api/v3/trades',
      params: { symbol, limit },
    });
  }

  async getKlines(params: {
    symbol: string;
    interval: string;
    startTime?: number;
    endTime?: number;
    limit?: number;
  }): Promise<unknown[][]> {
    return this.request({
      path: '/api/v3/klines',
      params,
    });
  }

  async getTicker24h(symbol?: string): Promise<Ticker24h | Ticker24h[]> {
    return this.request({
      path: '/api/v3/ticker/24hr',
      params: symbol ? { symbol } : {},
    });
  }

  async getTickerPrice(symbol?: string): Promise<TickerPrice | TickerPrice[]> {
    return this.request({
      path: '/api/v3/ticker/price',
      params: symbol ? { symbol } : {},
    });
  }

  async getAvgPrice(symbol: string): Promise<{ mins: number; price: string }> {
    return this.request({
      path: '/api/v3/avgPrice',
      params: { symbol },
    });
  }

  // ========== Private Endpoints ==========

  async createOrder(params: OrderRequest): Promise<OrderResponse> {
    return this.request({
      method: 'POST',
      path: '/api/v3/order',
      params: params as unknown as Record<string, unknown>,
      signed: true,
    });
  }

  async cancelOrder(symbol: string, orderId: number): Promise<OrderResponse> {
    return this.request({
      method: 'DELETE',
      path: '/api/v3/order',
      params: { symbol, orderId },
      signed: true,
    });
  }

  async cancelAllOrders(symbol: string): Promise<OrderResponse[]> {
    return this.request({
      method: 'DELETE',
      path: '/api/v3/openOrders',
      params: { symbol },
      signed: true,
    });
  }

  async getOrder(symbol: string, orderId: number): Promise<OrderResponse> {
    return this.request({
      path: '/api/v3/order',
      params: { symbol, orderId },
      signed: true,
    });
  }

  async getOpenOrders(symbol?: string): Promise<OrderResponse[]> {
    return this.request({
      path: '/api/v3/openOrders',
      params: symbol ? { symbol } : {},
      signed: true,
    });
  }

  async getAllOrders(symbol: string, limit = 500): Promise<OrderResponse[]> {
    return this.request({
      path: '/api/v3/allOrders',
      params: { symbol, limit },
      signed: true,
    });
  }

  async getAccount(): Promise<AccountInfo> {
    return this.request({
      path: '/api/v3/account',
      signed: true,
    });
  }

  async getMyTrades(symbol: string, limit = 500): Promise<MyTrade[]> {
    return this.request({
      path: '/api/v3/myTrades',
      params: { symbol, limit },
      signed: true,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.ping();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
