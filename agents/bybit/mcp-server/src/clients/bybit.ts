/**
 * Bybit V5 API Client
 * 
 * Reference: https://bybit-exchange.github.io/docs/v5/intro
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export type Category = 'spot' | 'linear' | 'inverse' | 'option';

export interface InstrumentInfo {
  symbol: string;
  contractType: string;
  status: string;
  baseCoin: string;
  quoteCoin: string;
  launchTime: string;
  priceScale: string;
  leverageFilter: {
    minLeverage: string;
    maxLeverage: string;
    leverageStep: string;
  };
  priceFilter: {
    minPrice: string;
    maxPrice: string;
    tickSize: string;
  };
  lotSizeFilter: {
    maxOrderQty: string;
    minOrderQty: string;
    qtyStep: string;
  };
}

export interface Ticker {
  symbol: string;
  lastPrice: string;
  indexPrice: string;
  markPrice: string;
  prevPrice24h: string;
  price24hPcnt: string;
  highPrice24h: string;
  lowPrice24h: string;
  turnover24h: string;
  volume24h: string;
  fundingRate: string;
  nextFundingTime: string;
  bid1Price: string;
  bid1Size: string;
  ask1Price: string;
  ask1Size: string;
}

export interface OrderBook {
  s: string;
  b: [string, string][];
  a: [string, string][];
  ts: number;
  u: number;
}

export interface Trade {
  execId: string;
  symbol: string;
  price: string;
  size: string;
  side: string;
  time: string;
  isBlockTrade: boolean;
}

export interface OrderRequest {
  category: Category;
  symbol: string;
  side: 'Buy' | 'Sell';
  orderType: 'Market' | 'Limit';
  qty: string;
  price?: string;
  timeInForce?: string;
  orderLinkId?: string;
  reduceOnly?: boolean;
  takeProfit?: string;
  stopLoss?: string;
}

export interface OrderResponse {
  orderId: string;
  orderLinkId: string;
}

export interface Order {
  orderId: string;
  orderLinkId: string;
  symbol: string;
  side: string;
  orderType: string;
  price: string;
  qty: string;
  cumExecQty: string;
  cumExecValue: string;
  orderStatus: string;
  timeInForce: string;
  createdTime: string;
  updatedTime: string;
}

export interface Position {
  symbol: string;
  side: string;
  size: string;
  avgPrice: string;
  positionValue: string;
  leverage: string;
  markPrice: string;
  liqPrice: string;
  takeProfit: string;
  stopLoss: string;
  unrealisedPnl: string;
  cumRealisedPnl: string;
}

export interface WalletBalance {
  accountType: string;
  totalEquity: string;
  totalWalletBalance: string;
  totalAvailableBalance: string;
  coin: Array<{
    coin: string;
    equity: string;
    walletBalance: string;
    availableToWithdraw: string;
    unrealisedPnl: string;
  }>;
}

// ============ Client ============

export class BybitClient extends BaseClient {
  constructor(apiKey?: string, secretKey?: string, testnet = false) {
    super({ apiKey, secretKey, testnet });
  }

  // ========== Public Endpoints ==========

  async getInstruments(category: Category, symbol?: string): Promise<{ list: InstrumentInfo[] }> {
    return this.request({
      path: '/v5/market/instruments-info',
      params: { category, symbol },
    });
  }

  async getOrderBook(category: Category, symbol: string, limit = 50): Promise<OrderBook> {
    const result = await this.request<{ s: string; b: [string, string][]; a: [string, string][]; ts: number; u: number }>({
      path: '/v5/market/orderbook',
      params: { category, symbol, limit },
    });
    return result;
  }

  async getTickers(category: Category, symbol?: string): Promise<{ list: Ticker[] }> {
    return this.request({
      path: '/v5/market/tickers',
      params: { category, symbol },
    });
  }

  async getKlines(params: {
    category: Category;
    symbol: string;
    interval: string;
    start?: number;
    end?: number;
    limit?: number;
  }): Promise<{ list: string[][] }> {
    return this.request({
      path: '/v5/market/kline',
      params,
    });
  }

  async getTrades(category: Category, symbol: string, limit = 100): Promise<{ list: Trade[] }> {
    return this.request({
      path: '/v5/market/recent-trade',
      params: { category, symbol, limit },
    });
  }

  async getFundingRateHistory(params: {
    category: Category;
    symbol: string;
    startTime?: number;
    endTime?: number;
    limit?: number;
  }): Promise<{ list: Array<{ symbol: string; fundingRate: string; fundingRateTimestamp: string }> }> {
    return this.request({
      path: '/v5/market/funding/history',
      params,
    });
  }

  async getServerTime(): Promise<{ timeSecond: string; timeNano: string }> {
    return this.request({ path: '/v5/market/time' });
  }

  // ========== Private Endpoints ==========

  async createOrder(params: OrderRequest): Promise<OrderResponse> {
    return this.request({
      method: 'POST',
      path: '/v5/order/create',
      params: params as unknown as Record<string, unknown>,
      signed: true,
    });
  }

  async amendOrder(params: {
    category: Category;
    symbol: string;
    orderId?: string;
    orderLinkId?: string;
    qty?: string;
    price?: string;
  }): Promise<OrderResponse> {
    return this.request({
      method: 'POST',
      path: '/v5/order/amend',
      params,
      signed: true,
    });
  }

  async cancelOrder(params: {
    category: Category;
    symbol: string;
    orderId?: string;
    orderLinkId?: string;
  }): Promise<OrderResponse> {
    return this.request({
      method: 'POST',
      path: '/v5/order/cancel',
      params,
      signed: true,
    });
  }

  async cancelAllOrders(category: Category, symbol?: string): Promise<{ list: OrderResponse[] }> {
    return this.request({
      method: 'POST',
      path: '/v5/order/cancel-all',
      params: { category, symbol },
      signed: true,
    });
  }

  async getOpenOrders(category: Category, symbol?: string): Promise<{ list: Order[] }> {
    return this.request({
      path: '/v5/order/realtime',
      params: { category, symbol },
      signed: true,
    });
  }

  async getOrderHistory(params: {
    category: Category;
    symbol?: string;
    orderId?: string;
    limit?: number;
  }): Promise<{ list: Order[] }> {
    return this.request({
      path: '/v5/order/history',
      params,
      signed: true,
    });
  }

  async getPositions(category: Category, symbol?: string): Promise<{ list: Position[] }> {
    return this.request({
      path: '/v5/position/list',
      params: { category, symbol },
      signed: true,
    });
  }

  async setLeverage(params: {
    category: Category;
    symbol: string;
    buyLeverage: string;
    sellLeverage: string;
  }): Promise<{}> {
    return this.request({
      method: 'POST',
      path: '/v5/position/set-leverage',
      params,
      signed: true,
    });
  }

  async setTradingStop(params: {
    category: Category;
    symbol: string;
    takeProfit?: string;
    stopLoss?: string;
    positionIdx?: number;
  }): Promise<{}> {
    return this.request({
      method: 'POST',
      path: '/v5/position/trading-stop',
      params,
      signed: true,
    });
  }

  async getWalletBalance(accountType: string): Promise<{ list: WalletBalance[] }> {
    return this.request({
      path: '/v5/account/wallet-balance',
      params: { accountType },
      signed: true,
    });
  }

  async getFeeRate(category: Category, symbol?: string): Promise<{ list: Array<{ symbol: string; takerFeeRate: string; makerFeeRate: string }> }> {
    return this.request({
      path: '/v5/account/fee-rate',
      params: { category, symbol },
      signed: true,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getServerTime();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
