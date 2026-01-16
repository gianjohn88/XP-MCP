/**
 * Jupiter Swap API Client
 * 
 * Complete coverage of Jupiter APIs:
 * - Quote API
 * - Swap API
 * - Price API
 * - Token API
 * 
 * Reference: https://hub.jup.ag/docs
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
  restrictIntermediateTokens?: boolean;
  onlyDirectRoutes?: boolean;
  asLegacyTransaction?: boolean;
  platformFeeBps?: number;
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
  platformFee?: {
    amount: string;
    feeBps: number;
  };
  priceImpactPct: string;
  routePlan: RoutePlan[];
  contextSlot: number;
  timeTaken: number;
}

export interface SwapRequest {
  quoteResponse: QuoteResponse;
  userPublicKey: string;
  wrapAndUnwrapSol?: boolean;
  useSharedAccounts?: boolean;
  feeAccount?: string;
  trackingAccount?: string;
  computeUnitPriceMicroLamports?: number | 'auto';
  asLegacyTransaction?: boolean;
  useTokenLedger?: boolean;
  destinationTokenAccount?: string;
  dynamicComputeUnitLimit?: boolean;
  skipUserAccountsRpcCalls?: boolean;
  dynamicSlippage?: {
    minBps: number;
    maxBps: number;
  };
}

export interface SwapResponse {
  swapTransaction: string;
  lastValidBlockHeight: number;
  prioritizationFeeLamports: number;
  computeUnitLimit: number;
  prioritizationType: {
    computeBudget: {
      microLamports: number;
      estimatedMicroLamports: number;
    };
  };
  dynamicSlippageReport?: {
    slippageBps: number;
    otherAmount: number;
    simulatedIncurredSlippageBps: number;
    amplificationRatio: string;
  };
  simulationError?: string;
}

export interface SwapInstructionsResponse {
  tokenLedgerInstruction?: Instruction;
  computeBudgetInstructions: Instruction[];
  setupInstructions: Instruction[];
  swapInstruction: Instruction;
  cleanupInstruction?: Instruction;
  otherInstructions: Instruction[];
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

export interface PriceData {
  id: string;
  type: string;
  price: string;
  extraInfo?: {
    lastSwappedPrice?: {
      lastJupiterSellAt: number;
      lastJupiterSellPrice: string;
      lastJupiterBuyAt: number;
      lastJupiterBuyPrice: string;
    };
    quotedPrice?: {
      buyPrice: string;
      buyAt: number;
      sellPrice: string;
      sellAt: number;
    };
    confidenceLevel: string;
  };
}

export interface PriceResponse {
  data: Record<string, PriceData>;
  timeTaken: number;
}

export interface TokenInfo {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  logoURI?: string;
  tags?: string[];
  daily_volume?: number;
  created_at?: string;
  freeze_authority?: string;
  mint_authority?: string;
  extensions?: {
    coingeckoId?: string;
  };
}

// ============ Client ============

export class JupiterClient extends BaseClient {
  constructor(apiKey?: string) {
    super({ apiKey, usePaidApi: !!apiKey });
  }

  // ========== Quote API ==========

  async getQuote(params: QuoteRequest): Promise<QuoteResponse> {
    return this.request({
      path: '/swap/v1/quote',
      params: {
        inputMint: params.inputMint,
        outputMint: params.outputMint,
        amount: params.amount,
        slippageBps: params.slippageBps,
        swapMode: params.swapMode,
        dexes: params.dexes,
        excludeDexes: params.excludeDexes,
        restrictIntermediateTokens: params.restrictIntermediateTokens,
        onlyDirectRoutes: params.onlyDirectRoutes,
        asLegacyTransaction: params.asLegacyTransaction,
        platformFeeBps: params.platformFeeBps,
        maxAccounts: params.maxAccounts,
      },
    });
  }

  // ========== Swap API ==========

  async getSwapTransaction(params: SwapRequest): Promise<SwapResponse> {
    return this.request({
      method: 'POST',
      path: '/swap/v1/swap',
      body: params,
    });
  }

  async getSwapInstructions(params: SwapRequest): Promise<SwapInstructionsResponse> {
    return this.request({
      method: 'POST',
      path: '/swap/v1/swap-instructions',
      body: params,
    });
  }

  // ========== Price API ==========

  async getPrice(mint: string): Promise<PriceData | null> {
    const response = await this.getPrices([mint]);
    return response.data[mint] || null;
  }

  async getPrices(mints: string[]): Promise<PriceResponse> {
    return this.request({
      path: '/price/v2',
      params: { ids: mints },
    });
  }

  // ========== Token API ==========

  async getTokenList(mode: 'strict' | 'all' = 'strict'): Promise<TokenInfo[]> {
    const path = mode === 'strict' ? '/tokens/v1/strict' : '/tokens/v1/all';
    return this.request({ path });
  }

  async getToken(mint: string): Promise<TokenInfo | null> {
    try {
      return await this.request({ path: `/tokens/v1/${mint}` });
    } catch {
      return null;
    }
  }

  async getTradableMints(): Promise<string[]> {
    return this.request({ path: '/tokens/v1/mints/tradable' });
  }

  async searchTokens(query: string): Promise<TokenInfo[]> {
    const tokens = await this.getTokenList('all');
    const lowerQuery = query.toLowerCase();
    return tokens.filter(t => 
      t.symbol.toLowerCase().includes(lowerQuery) ||
      t.name.toLowerCase().includes(lowerQuery) ||
      t.address.toLowerCase() === lowerQuery
    ).slice(0, 20);
  }

  // ========== Route Map ==========

  async getIndexedRouteMap(): Promise<Record<string, string[]>> {
    return this.request({ path: '/swap/v1/indexed-route-map' });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/swap/v1/quote', params: {
        inputMint: 'So11111111111111111111111111111111111111112',
        outputMint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
        amount: '1000000'
      }});
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
