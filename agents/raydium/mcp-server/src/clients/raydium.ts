/**
 * Raydium API Client
 * 
 * Complete coverage of Raydium APIs:
 * - Trade API (Swaps)
 * - Pool APIs (AMM, CLMM, CPMM)
 * - Token APIs
 * 
 * Reference: https://docs.raydium.io/raydium/for-developers/api
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface SwapQuoteRequest {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps: number;
  txVersion: 'V0' | 'LEGACY';
}

export interface RoutePlan {
  poolId: string;
  inputMint: string;
  outputMint: string;
  feeMint: string;
  feeRate: number;
  feeAmount: string;
  remainingAccounts: string[];
  lastPoolPriceX64?: string;
}

export interface SwapQuoteResponse {
  id: string;
  success: boolean;
  data: {
    inputMint: string;
    inputAmount: string;
    outputMint: string;
    outputAmount: string;
    otherAmountThreshold: string;
    slippageBps: number;
    priceImpactPct: number;
    routePlan: RoutePlan[];
    swapType: 'BaseIn' | 'BaseOut';
  };
}

export interface SwapTransactionRequest {
  computeUnitPriceMicroLamports: string;
  swapResponse: SwapQuoteResponse;
  txVersion: 'V0' | 'LEGACY';
  wallet: string;
  wrapSol?: boolean;
  unwrapSol?: boolean;
  inputAccount?: string;
  outputAccount?: string;
}

export interface SwapTransactionResponse {
  id: string;
  success: boolean;
  data: Array<{
    transaction: string;
    lastValidBlockHeight: number;
  }>;
}

export interface PriorityFeeResponse {
  id: string;
  success: boolean;
  data: {
    default: {
      vh: string;
      h: string;
      m: string;
    };
  };
}

export interface TokenInfo {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
}

export interface PoolInfo {
  id: string;
  type: 'Standard' | 'Concentrated' | 'CPMM';
  programId: string;
  mintA: TokenInfo;
  mintB: TokenInfo;
  price: number;
  tvl: number;
  day: {
    volume: number;
    volumeFee: number;
    apr: number;
    feeApr: number;
  };
  week: {
    volume: number;
    volumeFee: number;
    apr: number;
    feeApr: number;
  };
  month: {
    volume: number;
    volumeFee: number;
    apr: number;
    feeApr: number;
  };
  lpMint?: {
    address: string;
    decimals: number;
  };
}

export interface PoolListResponse {
  id: string;
  success: boolean;
  data: {
    count: number;
    data: PoolInfo[];
    hasNextPage: boolean;
  };
}

export interface TokenListResponse {
  id: string;
  success: boolean;
  data: {
    mintList: Array<{
      address: string;
      symbol: string;
      name: string;
      decimals: number;
      logoURI?: string;
      tags?: string[];
    }>;
  };
}

export interface TokenPriceResponse {
  id: string;
  success: boolean;
  data: Record<string, string>;
}

// ============ Client ============

export class RaydiumClient extends BaseClient {
  constructor(useDevnet = false) {
    super({ useDevnet });
  }

  // ========== Trade API ==========

  async swapQuoteIn(params: SwapQuoteRequest): Promise<SwapQuoteResponse> {
    return this.request({
      baseUrl: this.tradeApiUrl,
      path: '/compute/swap-base-in',
      params: {
        inputMint: params.inputMint,
        outputMint: params.outputMint,
        amount: params.amount,
        slippageBps: params.slippageBps,
        txVersion: params.txVersion,
      },
    });
  }

  async swapQuoteOut(params: SwapQuoteRequest): Promise<SwapQuoteResponse> {
    return this.request({
      baseUrl: this.tradeApiUrl,
      path: '/compute/swap-base-out',
      params: {
        inputMint: params.inputMint,
        outputMint: params.outputMint,
        amount: params.amount,
        slippageBps: params.slippageBps,
        txVersion: params.txVersion,
      },
    });
  }

  async swapTransaction(params: SwapTransactionRequest): Promise<SwapTransactionResponse> {
    const swapType = params.swapResponse.data.swapType;
    const path = swapType === 'BaseIn' 
      ? '/transaction/swap-base-in' 
      : '/transaction/swap-base-out';

    return this.request({
      baseUrl: this.tradeApiUrl,
      method: 'POST',
      path,
      body: params,
    });
  }

  async getPriorityFee(): Promise<PriorityFeeResponse> {
    return this.request({
      baseUrl: this.tradeApiUrl,
      path: '/priority-fee',
    });
  }

  // ========== Pool APIs ==========

  async getPools(params: {
    poolType?: 'all' | 'standard' | 'concentrated' | 'cpmm';
    poolSortField?: 'default' | 'liquidity' | 'volume24h' | 'fee24h' | 'apr24h';
    sortType?: 'asc' | 'desc';
    pageSize?: number;
    page?: number;
  } = {}): Promise<PoolListResponse> {
    return this.request({
      path: '/pools/info/list',
      params: {
        poolType: params.poolType || 'all',
        poolSortField: params.poolSortField || 'default',
        sortType: params.sortType || 'desc',
        pageSize: params.pageSize || 100,
        page: params.page || 1,
      },
    });
  }

  async getPoolById(poolId: string): Promise<{ id: string; success: boolean; data: PoolInfo[] }> {
    return this.request({
      path: '/pools/info/ids',
      params: { ids: poolId },
    });
  }

  async getPoolByMints(params: {
    mint1: string;
    mint2: string;
    poolType?: 'all' | 'standard' | 'concentrated' | 'cpmm';
  }): Promise<{ id: string; success: boolean; data: PoolInfo[] }> {
    return this.request({
      path: '/pools/info/mint',
      params: {
        mint1: params.mint1,
        mint2: params.mint2,
        poolType: params.poolType || 'all',
      },
    });
  }

  async getCLMMPools(params: {
    poolSortField?: string;
    sortType?: 'asc' | 'desc';
    pageSize?: number;
    page?: number;
  } = {}): Promise<PoolListResponse> {
    return this.getPools({
      poolType: 'concentrated',
      ...params,
    });
  }

  async getAMMPools(params: {
    poolSortField?: string;
    sortType?: 'asc' | 'desc';
    pageSize?: number;
    page?: number;
  } = {}): Promise<PoolListResponse> {
    return this.getPools({
      poolType: 'standard',
      ...params,
    });
  }

  async getCPMMPools(params: {
    poolSortField?: string;
    sortType?: 'asc' | 'desc';
    pageSize?: number;
    page?: number;
  } = {}): Promise<PoolListResponse> {
    return this.getPools({
      poolType: 'cpmm',
      ...params,
    });
  }

  // ========== Token APIs ==========

  async getTokenList(): Promise<TokenListResponse> {
    return this.request({
      path: '/mint/list',
    });
  }

  async getTokenInfo(mints: string[]): Promise<{ id: string; success: boolean; data: TokenInfo[] }> {
    return this.request({
      path: '/mint/ids',
      params: { mints },
    });
  }

  async getTokenPrice(mints: string[]): Promise<TokenPriceResponse> {
    return this.request({
      path: '/mint/price',
      params: { mints },
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/mint/list' });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
