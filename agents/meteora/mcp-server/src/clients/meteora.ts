/**
 * Meteora DLMM API Client
 * 
 * Dynamic Liquidity Market Maker on Solana.
 * Reference: https://docs.meteora.ag/api-reference/dlmm/overview
 */

import { BaseClient } from "./base.js";

// ============ Types ============

export interface ProtocolMetrics {
  totalValueLocked: number;
  totalVolume24h: number;
  totalFees24h: number;
  totalPairs: number;
  totalPositions: number;
}

export interface PairInfo {
  address: string;
  name: string;
  mintX: string;
  mintY: string;
  reserveX: string;
  reserveY: string;
  reserveXAmount: number;
  reserveYAmount: number;
  binStep: number;
  baseFeePercentage: string;
  maxFeePercentage: string;
  protocolFeePercentage: string;
  liquidity: string;
  rewardMintX: string;
  rewardMintY: string;
  fees24h: number;
  todayFees: number;
  tradeVolume24h: number;
  cumulativeTradeVolume: string;
  cumulativeFeeVolume: string;
  currentPrice: number;
  apr: number;
  apy: number;
  farmApr: number;
  farmApy: number;
  hide: boolean;
}

export interface PositionInfo {
  address: string;
  pair: string;
  owner: string;
  totalXAmount: string;
  totalYAmount: string;
  depositedX: string;
  depositedY: string;
  lowerBinId: number;
  upperBinId: number;
  feeX: string;
  feeY: string;
  rewardOne: string;
  rewardTwo: string;
  lastUpdatedAt: number;
}

export interface FeeHistoryEntry {
  timestamp: number;
  feeBps: number;
  volume: number;
}

export interface VolumeHistoryEntry {
  timestamp: number;
  volume: number;
  volumeX: string;
  volumeY: string;
}

export interface TVLHistoryEntry {
  timestamp: number;
  tvl: number;
  reserveX: string;
  reserveY: string;
}

export interface SwapHistoryEntry {
  signature: string;
  timestamp: number;
  inToken: string;
  outToken: string;
  inAmount: string;
  outAmount: string;
  fee: string;
  trader: string;
}

export interface WalletEarnings {
  wallet: string;
  pair: string;
  totalFeeX: string;
  totalFeeY: string;
  totalRewardOne: string;
  totalRewardTwo: string;
  totalDepositsX: string;
  totalDepositsY: string;
  totalWithdrawsX: string;
  totalWithdrawsY: string;
}

export interface ClaimableFees {
  feeX: string;
  feeY: string;
}

export interface ClaimableRewards {
  rewardOne: string;
  rewardTwo: string;
}

// ============ Client ============

export class MeteoraClient extends BaseClient {
  // ========== Protocol ==========

  async getProtocolMetrics(): Promise<ProtocolMetrics> {
    return this.request({ path: '/info/protocol_metrics' });
  }

  // ========== Pairs ==========

  async getAllPairs(): Promise<PairInfo[]> {
    return this.request({ path: '/pair/all' });
  }

  async getPairsByGroups(): Promise<Record<string, PairInfo[]>> {
    return this.request({ path: '/pair/all_by_groups' });
  }

  async getPair(pairAddress: string): Promise<PairInfo> {
    return this.request({ path: `/pair/${pairAddress}` });
  }

  // ========== Analytics ==========

  async getPairFeeHistory(pairAddress: string, days = 7): Promise<FeeHistoryEntry[]> {
    return this.request({
      path: `/pair/${pairAddress}/analytic/pair_fee_bps`,
      params: { days },
    });
  }

  async getPairVolume(pairAddress: string, days = 7): Promise<VolumeHistoryEntry[]> {
    return this.request({
      path: `/pair/${pairAddress}/analytic/pair_trade_volume`,
      params: { days },
    });
  }

  async getPairTVL(pairAddress: string, days = 7): Promise<TVLHistoryEntry[]> {
    return this.request({
      path: `/pair/${pairAddress}/analytic/pair_tvl`,
      params: { days },
    });
  }

  async getSwapHistory(pairAddress: string, limit = 100): Promise<SwapHistoryEntry[]> {
    return this.request({
      path: `/pair/${pairAddress}/analytic/swap_history`,
      params: { limit },
    });
  }

  // ========== Positions ==========

  async getPosition(positionAddress: string): Promise<PositionInfo> {
    return this.request({ path: `/position/${positionAddress}` });
  }

  async getPositionFees(positionAddress: string): Promise<ClaimableFees> {
    return this.request({ path: `/position/${positionAddress}/claim_fees` });
  }

  async getPositionRewards(positionAddress: string): Promise<ClaimableRewards> {
    return this.request({ path: `/position/${positionAddress}/claim_rewards` });
  }

  // ========== Wallet ==========

  async getWalletEarnings(walletAddress: string, pairAddress: string): Promise<WalletEarnings> {
    return this.request({ path: `/wallet/${walletAddress}/${pairAddress}/earning` });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/info/protocol_metrics' });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
