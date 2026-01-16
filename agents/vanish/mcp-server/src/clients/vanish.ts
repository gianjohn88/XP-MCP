/**
 * Vanish API Client
 * 
 * Privacy/stealth trading on Solana.
 * Reference: https://core.vanish.trade/start/introduction
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface DepositAddressResponse {
  address: string;
  tokenAddress: string;
  expiresAt: number;
}

export interface OneTimeWalletResponse {
  publicKey: string;
  expiresAt: number;
}

export interface TradeRequest {
  user: string;
  sourceToken: string;
  targetToken: string;
  amount: string;
  swapTransaction: string;
  oneTimeWallet: string;
  preferNonJito?: boolean;
  timestamp: number;
  signature: string;
}

export interface TradeResponse {
  tradeId: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  transaction?: string;
  bundleId?: string;
  expectedOutput: string;
}

export interface WithdrawalRequest {
  user: string;
  tokenAddress: string;
  amount: string;
  destinationAddress: string;
  extraSol?: string;
  timestamp: number;
  signature: string;
}

export interface WithdrawalResponse {
  withdrawalId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  transaction?: string;
  signature?: string;
}

export interface BalanceEntry {
  tokenAddress: string;
  amount: string;
  usdValue: number;
}

export interface BalanceResponse {
  balances: BalanceEntry[];
  totalUsdValue: number;
}

export interface PositionResponse {
  tokenAddress: string;
  totalBought: string;
  totalSold: string;
  remaining: string;
  avgBuyPrice: number;
  avgSellPrice: number;
  realizedPnl: number;
  unrealizedPnl: number;
  usdValue: number;
}

export interface TradeHistoryEntry {
  tradeId: string;
  timestamp: number;
  sourceToken: string;
  targetToken: string;
  sourceAmount: string;
  targetAmount: string;
  status: string;
  transactionSignature?: string;
}

export interface CommitRequest {
  user: string;
  timestamp: number;
  signature: string;
}

// ============ Client ============

export class VanishClient extends BaseClient {
  constructor(apiKey: string, useDevnet = false) {
    super({ apiKey, useDevnet });
  }

  // ========== Deposits ==========

  async getDepositAddress(tokenAddress: string): Promise<DepositAddressResponse> {
    return this.request({
      path: '/deposit_address',
      params: { token_address: tokenAddress },
    });
  }

  async commitDeposit(params: CommitRequest): Promise<{ success: boolean }> {
    return this.request({
      method: 'POST',
      path: '/commit',
      body: params,
    });
  }

  // ========== Trading ==========

  async getOneTimeWallet(): Promise<OneTimeWalletResponse> {
    return this.request({ path: '/one-time-wallet' });
  }

  async createTrade(params: TradeRequest): Promise<TradeResponse> {
    return this.request({
      method: 'POST',
      path: '/trade/create',
      body: params,
    });
  }

  async commitTrade(params: CommitRequest): Promise<{ success: boolean }> {
    return this.request({
      method: 'POST',
      path: '/commit',
      body: params,
    });
  }

  // ========== Withdrawals ==========

  async createWithdrawal(params: WithdrawalRequest): Promise<WithdrawalResponse> {
    return this.request({
      method: 'POST',
      path: '/withdraw/create',
      body: params,
    });
  }

  async commitWithdrawal(params: CommitRequest): Promise<{ success: boolean }> {
    return this.request({
      method: 'POST',
      path: '/commit',
      body: params,
    });
  }

  // ========== Account ==========

  async getBalances(): Promise<BalanceResponse> {
    return this.request({ path: '/account/balances' });
  }

  async getTopPositions(params: CommitRequest): Promise<PositionResponse[]> {
    return this.request({
      method: 'POST',
      path: '/account/positions/top',
      body: params,
    });
  }

  async getPosition(tokenAddress: string, params: CommitRequest): Promise<PositionResponse> {
    return this.request({
      method: 'POST',
      path: `/account/positions/${tokenAddress}`,
      body: params,
    });
  }

  async getTradeHistory(params: CommitRequest & { page?: number; limit?: number }): Promise<TradeHistoryEntry[]> {
    return this.request({
      method: 'POST',
      path: '/account/transactions/trades',
      body: params,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/account/balances' });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
