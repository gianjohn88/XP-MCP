/**
 * Sol Incinerator API Client
 * 
 * Solana wallet cleanup tool.
 * Reference: https://docs.sol-incinerator.com/api
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface BurnRequest {
  userPublicKey: string;
  assetId: string;
  amount?: string;
  closeAccount?: boolean;
  feePayer?: string;
  priorityFee?: number;
}

export interface BurnResponse {
  transaction: string;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
}

export interface BurnPreviewResponse {
  assetId: string;
  assetType: 'token' | 'nft' | 'pnft' | 'edition' | 'cnft';
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  accountsToClose: number;
}

export interface CloseRequest {
  userPublicKey: string;
  tokenAccount: string;
  feePayer?: string;
  priorityFee?: number;
}

export interface CloseResponse {
  transaction: string;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
}

export interface BatchCloseAllRequest {
  userPublicKey: string;
  feePayer?: string;
  priorityFee?: number;
}

export interface BatchCloseAllResponse {
  transactions: string[];
  totalAccounts: number;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  transactionCount: number;
}

export interface BatchCloseAllPreviewResponse {
  totalAccounts: number;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  transactionCount: number;
  accounts: Array<{
    address: string;
    mint: string;
    estimatedReclaim: number;
  }>;
}

export interface InstructionsResponse {
  instructions: Array<{
    programId: string;
    keys: Array<{
      pubkey: string;
      isSigner: boolean;
      isWritable: boolean;
    }>;
    data: string;
  }>;
  estimatedReclaim: number;
  fee: number;
}

export interface StatusResponse {
  status: 'ok' | 'degraded' | 'down';
  version: string;
  timestamp: number;
}

// ============ Client ============

export class IncineratorClient extends BaseClient {
  constructor(apiKey?: string) {
    super({ apiKey });
  }

  // ========== Status ==========

  async getStatus(): Promise<StatusResponse> {
    return this.request({
      path: '/',
      requiresAuth: false,
    });
  }

  // ========== Burn ==========

  async burn(params: BurnRequest): Promise<BurnResponse> {
    return this.request({
      method: 'POST',
      path: '/burn',
      body: params,
    });
  }

  async burnPreview(params: { userPublicKey: string; assetId: string }): Promise<BurnPreviewResponse> {
    return this.request({
      method: 'POST',
      path: '/burn/preview',
      body: params,
    });
  }

  async burnInstructions(params: BurnRequest): Promise<InstructionsResponse> {
    return this.request({
      method: 'POST',
      path: '/burn-instructions',
      body: params,
    });
  }

  // ========== Close ==========

  async close(params: CloseRequest): Promise<CloseResponse> {
    return this.request({
      method: 'POST',
      path: '/close',
      body: params,
    });
  }

  async closeInstructions(params: CloseRequest): Promise<InstructionsResponse> {
    return this.request({
      method: 'POST',
      path: '/close-instructions',
      body: params,
    });
  }

  // ========== Batch ==========

  async batchCloseAll(params: BatchCloseAllRequest): Promise<BatchCloseAllResponse> {
    return this.request({
      method: 'POST',
      path: '/batch/close-all',
      body: params,
    });
  }

  async batchCloseAllPreview(params: { userPublicKey: string }): Promise<BatchCloseAllPreviewResponse> {
    return this.request({
      method: 'POST',
      path: '/batch/close-all/preview',
      body: params,
    });
  }

  async batchCloseAllInstructions(params: { userPublicKey: string }): Promise<InstructionsResponse> {
    return this.request({
      method: 'POST',
      path: '/batch/close-all-instructions',
      body: params,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      const status = await this.getStatus();
      return { status: status.status, latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
