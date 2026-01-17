/**
 * Hyperliquid API Client
 * 
 * Reference: https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface Meta {
  universe: Array<{
    name: string;
    szDecimals: number;
    maxLeverage: number;
    onlyIsolated: boolean;
  }>;
}

export interface L2Book {
  coin: string;
  levels: [
    Array<{ px: string; sz: string; n: number }>,
    Array<{ px: string; sz: string; n: number }>
  ];
  time: number;
}

export interface Candle {
  t: number;    // Timestamp
  T: number;    // Close timestamp
  s: string;    // Symbol
  i: string;    // Interval
  o: string;    // Open
  c: string;    // Close
  h: string;    // High
  l: string;    // Low
  v: string;    // Volume
  n: number;    // Number of trades
}

export interface UserState {
  assetPositions: Array<{
    position: {
      coin: string;
      szi: string;
      leverage: {
        type: string;
        value: number;
      };
      entryPx: string;
      positionValue: string;
      unrealizedPnl: string;
      returnOnEquity: string;
      liquidationPx: string;
      marginUsed: string;
    };
  }>;
  crossMarginSummary: {
    accountValue: string;
    totalNtlPos: string;
    totalRawUsd: string;
    totalMarginUsed: string;
    withdrawable: string;
  };
  marginSummary: {
    accountValue: string;
    totalNtlPos: string;
    totalRawUsd: string;
  };
}

export interface Order {
  coin: string;
  side: string;
  limitPx: string;
  sz: string;
  oid: number;
  timestamp: number;
  origSz: string;
  cloid?: string;
}

export interface Fill {
  coin: string;
  px: string;
  sz: string;
  side: string;
  time: number;
  startPosition: string;
  dir: string;
  closedPnl: string;
  hash: string;
  oid: number;
  crossed: boolean;
  fee: string;
  tid: number;
  feeToken: string;
}

export interface FundingHistory {
  coin: string;
  fundingRate: string;
  premium: string;
  time: number;
}

// ============ Client ============

export class HyperliquidClient extends BaseClient {
  constructor(walletAddress?: string, privateKey?: string, testnet = false) {
    super({ walletAddress, privateKey, testnet });
  }

  // ========== Info Endpoints ==========

  async getMeta(): Promise<Meta> {
    return this.request({
      endpoint: 'info',
      body: { type: 'meta' },
    });
  }

  async getAllMids(): Promise<Record<string, string>> {
    return this.request({
      endpoint: 'info',
      body: { type: 'allMids' },
    });
  }

  async getL2Book(coin: string): Promise<L2Book> {
    return this.request({
      endpoint: 'info',
      body: { type: 'l2Book', coin },
    });
  }

  async getCandles(params: {
    coin: string;
    interval: string;
    startTime: number;
    endTime?: number;
  }): Promise<Candle[]> {
    return this.request({
      endpoint: 'info',
      body: {
        type: 'candleSnapshot',
        req: {
          coin: params.coin,
          interval: params.interval,
          startTime: params.startTime,
          endTime: params.endTime || Date.now(),
        },
      },
    });
  }

  async getFundingHistory(params: {
    coin: string;
    startTime: number;
    endTime?: number;
  }): Promise<FundingHistory[]> {
    return this.request({
      endpoint: 'info',
      body: {
        type: 'fundingHistory',
        coin: params.coin,
        startTime: params.startTime,
        endTime: params.endTime || Date.now(),
      },
    });
  }

  async getUserState(user: string): Promise<UserState> {
    return this.request({
      endpoint: 'info',
      body: { type: 'clearinghouseState', user },
    });
  }

  async getOpenOrders(user: string): Promise<Order[]> {
    return this.request({
      endpoint: 'info',
      body: { type: 'openOrders', user },
    });
  }

  async getUserFills(user: string): Promise<Fill[]> {
    return this.request({
      endpoint: 'info',
      body: { type: 'userFills', user },
    });
  }

  async getUserFunding(params: {
    user: string;
    startTime: number;
    endTime?: number;
  }): Promise<Array<{
    time: number;
    coin: string;
    usdc: string;
    szi: string;
    fundingRate: string;
  }>> {
    return this.request({
      endpoint: 'info',
      body: {
        type: 'userFunding',
        user: params.user,
        startTime: params.startTime,
        endTime: params.endTime || Date.now(),
      },
    });
  }

  async getUserRateLimit(user: string): Promise<{
    cumVlm: string;
    nRequestsUsed: number;
    nRequestsCap: number;
  }> {
    return this.request({
      endpoint: 'info',
      body: { type: 'userRateLimit', user },
    });
  }

  // ========== Exchange Endpoints ==========
  // Note: These require wallet signature which is complex to implement
  // In production, use the official Python SDK or implement EIP-712 signing

  async placeOrder(params: {
    action: {
      type: 'order';
      orders: Array<{
        a: number;
        b: boolean;
        p: string;
        s: string;
        r: boolean;
        t: { limit: { tif: string } } | { trigger: { isMarket: boolean; triggerPx: string; tpsl: string } };
        c?: string;
      }>;
      grouping: string;
    };
    nonce: number;
    signature: { r: string; s: string; v: number };
    vaultAddress?: string;
  }): Promise<{ status: string; response: { type: string; data: { statuses: Array<{ resting?: { oid: number } }> } } }> {
    return this.request({
      endpoint: 'exchange',
      body: params,
    });
  }

  async cancelOrder(params: {
    action: {
      type: 'cancel';
      cancels: Array<{ a: number; o: number }>;
    };
    nonce: number;
    signature: { r: string; s: string; v: number };
    vaultAddress?: string;
  }): Promise<{ status: string }> {
    return this.request({
      endpoint: 'exchange',
      body: params,
    });
  }

  async updateLeverage(params: {
    action: {
      type: 'updateLeverage';
      asset: number;
      isCross: boolean;
      leverage: number;
    };
    nonce: number;
    signature: { r: string; s: string; v: number };
    vaultAddress?: string;
  }): Promise<{ status: string }> {
    return this.request({
      endpoint: 'exchange',
      body: params,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getMeta();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
