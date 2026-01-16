/**
 * Data API Client
 * 
 * Positions, balances, trade history, analytics.
 * Base URL: https://data-api.polymarket.com
 */

import { BaseClient, ClientConfig, AuthConfig } from "./base.js";
import { Cache } from "./cache.js";
import { RateLimiter } from "./rate-limiter.js";
import { Logger } from "./logger.js";

// ============ Types ============

export interface Position {
  asset_id: string;
  market: string;
  outcome: string;
  size: string;
  avgPrice: string;
  currentPrice: string;
  value: string;
  pnl: string;
  pnlPercent: string;
  realized: string;
  unrealized: string;
}

export interface Balance {
  address: string;
  balance: string;
  available: string;
  locked: string;
}

export interface Allowance {
  token: string;
  spender: string;
  amount: string;
}

export interface TradeHistoryEntry {
  id: string;
  market: string;
  asset_id: string;
  outcome: string;
  side: "BUY" | "SELL";
  price: string;
  size: string;
  fee: string;
  timestamp: string;
  transaction_hash: string;
}

export interface ProfitLoss {
  market?: string;
  realized: string;
  unrealized: string;
  total: string;
  trades: number;
  winRate: string;
  avgWin: string;
  avgLoss: string;
}

export interface Activity {
  id: string;
  type: "TRADE" | "DEPOSIT" | "WITHDRAWAL" | "REWARD" | "FEE";
  amount: string;
  asset: string;
  timestamp: string;
  details: Record<string, unknown>;
}

export interface PriceHistoryPoint {
  timestamp: string;
  price: string;
  volume: string;
}

export interface VolumeHistoryPoint {
  timestamp: string;
  volume: string;
  trades: number;
}

export interface LiquidityHistoryPoint {
  timestamp: string;
  liquidity: string;
  bidLiquidity: string;
  askLiquidity: string;
}

export interface GetPositionsParams {
  market?: string;
  limit?: number;
  offset?: number;
}

export interface GetTradeHistoryParams {
  market?: string;
  limit?: number;
  offset?: number;
  start_ts?: number;
  end_ts?: number;
}

export interface GetProfitLossParams {
  market?: string;
  start_ts?: number;
  end_ts?: number;
}

export interface GetActivityParams {
  limit?: number;
  offset?: number;
  type?: string;
}

export interface GetPriceHistoryParams {
  interval?: string;
  start_ts?: number;
  end_ts?: number;
  limit?: number;
}

export interface GetVolumeHistoryParams {
  interval?: string;
  start_ts?: number;
  end_ts?: number;
}

export interface GetLiquidityHistoryParams {
  interval?: string;
  start_ts?: number;
  end_ts?: number;
}

// ============ Client ============

export class DataClient extends BaseClient {
  constructor(
    config: ClientConfig,
    auth: AuthConfig | undefined,
    cache: Cache,
    rateLimiter: RateLimiter,
    logger: Logger
  ) {
    super(config, auth, cache, rateLimiter, logger, "data");
  }

  // ========== Positions ==========

  /**
   * Get all positions for an address
   */
  async getPositions(
    address: string,
    params: GetPositionsParams = {}
  ): Promise<Position[]> {
    return this.request<Position[]>({
      path: `/positions/${address}`,
      params: {
        market: params.market,
        limit: params.limit || 100,
        offset: params.offset,
      },
      auth: true,
      cacheTtl: 10000, // 10 seconds
    });
  }

  /**
   * Get position for a specific token
   */
  async getPosition(address: string, tokenId: string): Promise<Position | null> {
    const positions = await this.getPositions(address);
    return positions.find(p => p.asset_id === tokenId) || null;
  }

  // ========== Balances ==========

  /**
   * Get balance for an address
   */
  async getBalance(address: string): Promise<Balance> {
    return this.request<Balance>({
      path: `/balance/${address}`,
      auth: true,
      cacheTtl: 10000,
    });
  }

  /**
   * Get allowances for an address
   */
  async getAllowances(address: string): Promise<Allowance[]> {
    return this.request<Allowance[]>({
      path: `/allowances/${address}`,
      auth: true,
      cacheTtl: 60000, // 1 minute
    });
  }

  // ========== Trade History ==========

  /**
   * Get trade history for an address
   */
  async getTradeHistory(
    address: string,
    params: GetTradeHistoryParams = {}
  ): Promise<TradeHistoryEntry[]> {
    return this.request<TradeHistoryEntry[]>({
      path: `/trades/${address}`,
      params: {
        market: params.market,
        limit: params.limit || 100,
        offset: params.offset,
        start_ts: params.start_ts,
        end_ts: params.end_ts,
      },
      auth: true,
      cacheTtl: 30000, // 30 seconds
    });
  }

  // ========== Analytics ==========

  /**
   * Get profit/loss for an address
   */
  async getProfitLoss(
    address: string,
    params: GetProfitLossParams = {}
  ): Promise<ProfitLoss> {
    return this.request<ProfitLoss>({
      path: `/pnl/${address}`,
      params: {
        market: params.market,
        start_ts: params.start_ts,
        end_ts: params.end_ts,
      },
      auth: true,
      cacheTtl: 60000,
    });
  }

  /**
   * Get activity feed for an address
   */
  async getActivity(
    address: string,
    params: GetActivityParams = {}
  ): Promise<Activity[]> {
    return this.request<Activity[]>({
      path: `/activity/${address}`,
      params: {
        limit: params.limit || 100,
        offset: params.offset,
        type: params.type,
      },
      auth: true,
      cacheTtl: 30000,
    });
  }

  // ========== Historical Data ==========

  /**
   * Get price history for a token
   */
  async getPriceHistory(
    tokenId: string,
    params: GetPriceHistoryParams = {}
  ): Promise<PriceHistoryPoint[]> {
    return this.request<PriceHistoryPoint[]>({
      path: `/price-history/${tokenId}`,
      params: {
        interval: params.interval || "1h",
        start_ts: params.start_ts,
        end_ts: params.end_ts,
        limit: params.limit || 100,
      },
      cacheTtl: 60000,
    });
  }

  /**
   * Get volume history for a market
   */
  async getVolumeHistory(
    marketId: string,
    params: GetVolumeHistoryParams = {}
  ): Promise<VolumeHistoryPoint[]> {
    return this.request<VolumeHistoryPoint[]>({
      path: `/volume-history/${marketId}`,
      params: {
        interval: params.interval || "1d",
        start_ts: params.start_ts,
        end_ts: params.end_ts,
      },
      cacheTtl: 300000, // 5 minutes
    });
  }

  /**
   * Get liquidity history for a market
   */
  async getLiquidityHistory(
    marketId: string,
    params: GetLiquidityHistoryParams = {}
  ): Promise<LiquidityHistoryPoint[]> {
    return this.request<LiquidityHistoryPoint[]>({
      path: `/liquidity-history/${marketId}`,
      params: {
        interval: params.interval || "1d",
        start_ts: params.start_ts,
        end_ts: params.end_ts,
      },
      cacheTtl: 300000,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      // Data API may require auth, so we just check connectivity
      await this.request({ 
        path: "/health",
        cache: false, 
        retries: 0 
      });
      return { status: "healthy", latency: Date.now() - start };
    } catch {
      return { status: "unhealthy", latency: Date.now() - start };
    }
  }
}
