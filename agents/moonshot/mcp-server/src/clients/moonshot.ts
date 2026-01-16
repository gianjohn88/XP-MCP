/**
 * Moonshot/Moonit API Client
 * 
 * Bonding curve token launchpad on Solana.
 * Reference: https://github.com/gomoonit/moonit-sdk
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface TokenInfo {
  mint: string;
  name: string;
  symbol: string;
  decimals: number;
  description?: string;
  imageUri?: string;
  curveType: 'standard' | 'flat';
  curvePosition: CurvePosition;
  graduated: boolean;
  creator: string;
  createdAt: number;
}

export interface CurvePosition {
  currentPrice: number;
  marketCap: number;
  totalSupply: string;
  circulatingSupply: string;
  collateral: string;
  progress: number;
  graduationThreshold: string;
}

export interface QuoteRequest {
  tokenMint: string;
  amount: string;
  side: 'buy' | 'sell';
  fixedSide: 'in' | 'out';
}

export interface QuoteResponse {
  inputAmount: string;
  outputAmount: string;
  priceImpact: number;
  fee: string;
  price: number;
  minOutput?: string;
  maxInput?: string;
}

export interface TradeRequest {
  tokenMint: string;
  amount: string;
  fixedSide: 'in' | 'out';
  slippageBps?: number;
}

export interface TradeResponse {
  transaction: string;
  expectedAmount: string;
  priceImpact: number;
  fee: string;
}

export interface MintRequest {
  name: string;
  symbol: string;
  description?: string;
  imageUri?: string;
  curveType: 'standard' | 'flat';
  initialBuy?: string;
  creatorAllocation?: number;
  graduationDex?: 'raydium' | 'meteora';
}

export interface MintResponse {
  mint: string;
  transaction: string;
  signature?: string;
}

// ============ Client ============

export class MoonshotClient extends BaseClient {
  private apiUrl: string;

  constructor(config: ClientConfig) {
    super(config);
    this.apiUrl = config.environment === 'mainnet'
      ? 'https://api.moon.it'
      : 'https://api-devnet.moon.it';
  }

  private async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: unknown;
  }): Promise<T> {
    const { method = 'GET', path, params, body } = options;

    const url = new URL(`${this.apiUrl}${path}`);
    
    if (params && method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Moonshot API Error ${response.status}: ${error}`);
    }

    return response.json();
  }

  // ========== Token Info ==========

  async getToken(mint: string): Promise<TokenInfo> {
    return this.request({
      path: `/token/${mint}`,
    });
  }

  async getPrice(mint: string): Promise<{ price: number; marketCap: number }> {
    const token = await this.getToken(mint);
    return {
      price: token.curvePosition.currentPrice,
      marketCap: token.curvePosition.marketCap,
    };
  }

  async getCurvePosition(mint: string): Promise<CurvePosition> {
    const token = await this.getToken(mint);
    return token.curvePosition;
  }

  // ========== Trading ==========

  async getQuote(params: QuoteRequest): Promise<QuoteResponse> {
    return this.request({
      path: '/quote',
      params: {
        tokenMint: params.tokenMint,
        amount: params.amount,
        side: params.side,
        fixedSide: params.fixedSide,
      },
    });
  }

  async buy(params: TradeRequest): Promise<TradeResponse> {
    return this.request({
      method: 'POST',
      path: '/trade/buy',
      body: {
        tokenMint: params.tokenMint,
        amount: params.amount,
        fixedSide: params.fixedSide,
        slippageBps: params.slippageBps || 500,
      },
    });
  }

  async sell(params: TradeRequest): Promise<TradeResponse> {
    return this.request({
      method: 'POST',
      path: '/trade/sell',
      body: {
        tokenMint: params.tokenMint,
        amount: params.amount,
        fixedSide: params.fixedSide,
        slippageBps: params.slippageBps || 500,
      },
    });
  }

  // ========== Minting ==========

  async prepareMint(params: MintRequest): Promise<MintResponse> {
    return this.request({
      method: 'POST',
      path: '/mint/prepare',
      body: params,
    });
  }

  async submitMint(transaction: string): Promise<{ signature: string }> {
    return this.request({
      method: 'POST',
      path: '/mint/submit',
      body: { transaction },
    });
  }

  // ========== Utility ==========

  async calculateCollateral(params: {
    tokenMint: string;
    tokenAmount: string;
  }): Promise<{ collateral: string }> {
    return this.request({
      path: '/calculate/collateral',
      params,
    });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ path: '/health' });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
