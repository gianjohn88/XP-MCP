/**
 * DFlow Swap API Client
 * 
 * Complete coverage of DFlow APIs:
 * - Imperative Swaps (Quote, Swap, Swap Instructions)
 * - Order API (Unified quote + transaction)
 * - Declarative Swaps (Intent-based)
 * - Token & Venue APIs
 * 
 * Reference: https://pond.dflow.net/swap-api-reference/introduction
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface QuoteRequest {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps?: number;
  swapMode?: 'ExactIn' | 'ExactOut';
  dexes?: string[];
  excludeDexes?: string[];
  platformFeeBps?: number;
  platformFeeMode?: 'input' | 'output';
  onlyDirectRoutes?: boolean;
  maxAccounts?: number;
}

export interface RoutePlan {
  swapInfo: {
    ammKey: string;
    label: string;
    inputMint: string;
    outputMint: string;
    inAmount: string;
    outAmount: string;
    feeAmount: string;
    feeMint: string;
  };
  percent: number;
}

export interface QuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  otherAmountThreshold: string;
  swapMode: string;
  slippageBps: number;
  priceImpactPct: string;
  routePlan: RoutePlan[];
  contextSlot: number;
  timeTaken: number;
}

export interface SwapRequest {
  quoteResponse: QuoteResponse;
  userPublicKey: string;
  wrapAndUnwrapSol?: boolean;
  computeUnitPriceMicroLamports?: number | 'auto';
  dynamicComputeUnitLimit?: boolean;
  destinationTokenAccount?: string;
  feeAccount?: string;
}

export interface SwapResponse {
  swapTransaction: string;
  lastValidBlockHeight: number;
  prioritizationFeeLamports: number;
  computeUnitLimit: number;
  simulationError?: string;
}

export interface SwapInstructionsResponse {
  computeBudgetInstructions: Instruction[];
  setupInstructions: Instruction[];
  swapInstruction: Instruction;
  cleanupInstruction?: Instruction;
  addressLookupTableAddresses: string[];
  prioritizationFeeLamports: number;
  computeUnitLimit: number;
}

export interface Instruction {
  programId: string;
  accounts: Array<{
    pubkey: string;
    isSigner: boolean;
    isWritable: boolean;
  }>;
  data: string;
}

export interface OrderRequest {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps?: number;
  userPublicKey?: string;
  swapMode?: 'ExactIn' | 'ExactOut';
  executionMode?: 'sync' | 'async';
  wrapAndUnwrapSol?: boolean;
  computeUnitPriceMicroLamports?: number | 'auto';
}

export interface OrderResponse {
  orderId: string;
  quote: QuoteResponse;
  transaction?: string;
  lastValidBlockHeight?: number;
  status: 'pending' | 'filled' | 'partial' | 'expired' | 'failed';
}

export interface OrderStatusResponse {
  orderId: string;
  status: 'pending' | 'filled' | 'partial' | 'expired' | 'failed';
  filledAmount?: string;
  transactionSignature?: string;
  updatedAt: number;
}

export interface IntentRequest {
  inputMint: string;
  outputMint: string;
  amount: string;
  minOutputAmount: string;
  userPublicKey: string;
  expiresAt?: number;
  metadata?: Record<string, string>;
}

export interface IntentResponse {
  intentId: string;
  status: 'submitted' | 'matching' | 'executing' | 'filled' | 'expired' | 'failed';
  inputMint: string;
  outputMint: string;
  inputAmount: string;
  outputAmount?: string;
  transactionSignature?: string;
  createdAt: number;
  updatedAt: number;
}

export interface TokenInfo {
  mint: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
  tags?: string[];
}

export interface VenueInfo {
  id: string;
  name: string;
  type: 'amm' | 'clmm' | 'orderbook';
  enabled: boolean;
}

// ============ Client ============

export class DFlowClient extends BaseClient {
  constructor(apiKey: string) {
    super({ apiKey });
  }

  // ========== Imperative Swap API ==========

  async getQuote(params: QuoteRequest): Promise<QuoteResponse> {
    return this.request({
      path: '/quote',
      params: {
        inputMint: params.inputMint,
        outputMint: params.outputMint,
        amount: params.amount,
        slippageBps: params.slippageBps,
        swapMode: params.swapMode,
        dexes: params.dexes,
        excludeDexes: params.excludeDexes,
        platformFeeBps: params.platformFeeBps,
        platformFeeMode: params.platformFeeMode,
        onlyDirectRoutes: params.onlyDirectRoutes,
        maxAccounts: params.maxAccounts,
      },
    });
  }

  async getSwapTransaction(params: SwapRequest): Promise<SwapResponse> {
    return this.request({
      method: 'POST',
      path: '/swap',
      body: params,
    });
  }

  async getSwapInstructions(params: SwapRequest): Promise<SwapInstructionsResponse> {
    return this.request({
      method: 'POST',
      path: '/swap-instructions',
      body: params,
    });
  }

  // ========== Order API ==========

  async getOrder(params: OrderRequest): Promise<OrderResponse> {
    return this.request({
      path: '/order',
      params: {
        inputMint: params.inputMint,
        outputMint: params.outputMint,
        amount: params.amount,
        slippageBps: params.slippageBps,
        userPublicKey: params.userPublicKey,
        swapMode: params.swapMode,
        executionMode: params.executionMode,
        wrapAndUnwrapSol: params.wrapAndUnwrapSol,
        computeUnitPriceMicroLamports: params.computeUnitPriceMicroLamports,
      },
    });
  }

  async getOrderStatus(orderId: string): Promise<OrderStatusResponse> {
    return this.request({
      path: '/order-status',
      params: { orderId },
    });
  }

  // ========== Declarative Swap API ==========

  async submitIntent(params: IntentRequest): Promise<IntentResponse> {
    return this.request({
      method: 'POST',
      path: '/submit-intent',
      body: params,
    });
  }

  async getIntentStatus(intentId: string): Promise<IntentResponse> {
    return this.request({
      path: '/intent-status',
      params: { intentId },
    });
  }

  // ========== Token & Venue API ==========

  async getTokens(): Promise<TokenInfo[]> {
    return this.request({ path: '/tokens' });
  }

  async getVenues(): Promise<VenueInfo[]> {
    return this.request({ path: '/venues' });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/tokens' });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
