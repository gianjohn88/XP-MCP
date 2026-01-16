/**
 * Solscan API Client
 * 
 * Complete coverage of Solscan Pro API v2.0
 * Base URL: https://pro-api.solscan.io/v2.0
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  errors?: { code: number; message: string };
}

// Account Types
export interface AccountDetail {
  account: string;
  lamports: number;
  owner: string;
  type: string;
  rentEpoch: number;
  executable: boolean;
}

export interface Portfolio {
  total_value: number;
  native_balance: {
    amount: number;
    balance: number;
    token_price: number;
    token_decimals: number;
    token_name: string;
    token_symbol: string;
    token_icon: string;
    value: number;
  };
  tokens: TokenBalance[];
  positions: Position[];
}

export interface TokenBalance {
  token_address: string;
  amount: number;
  balance: number;
  token_price: number;
  token_decimals: number;
  token_name: string;
  token_symbol: string;
  token_icon: string;
  value: number;
}

export interface Position {
  position_id: string;
  created_time: number;
  token_address: string;
  position_owner: string;
  position_value: number;
  pool_id: string;
  program: string;
  position_type: string;
  is_position_in_range: boolean;
}

export interface Transfer {
  block_id: number;
  block_time: number;
  tx_hash: string;
  from_address: string;
  to_address: string;
  token_address: string;
  token_decimals: number;
  amount: number;
  flow: "in" | "out";
  activity_type: string;
}

export interface DefiActivity {
  block_id: number;
  block_time: number;
  tx_hash: string;
  activity_type: string;
  from_address: string;
  to_address: string;
  platform: string;
  sources: string[];
  amount_info: {
    token1: string;
    token1_decimals: number;
    amount1: number;
    token2: string;
    token2_decimals: number;
    amount2: number;
  };
  value: number;
}

export interface BalanceChange {
  block_id: number;
  block_time: number;
  tx_hash: string;
  token_address: string;
  token_decimals: number;
  pre_balance: number;
  post_balance: number;
  change_amount: number;
  change_type: string;
}

export interface Transaction {
  tx_hash: string;
  block_id: number;
  block_time: number;
  status: string;
  fee: number;
  signer: string[];
}

export interface TokenAccount {
  token_account: string;
  token_address: string;
  token_amount: number;
  token_decimals: number;
  owner: string;
}

export interface StakeAccount {
  stake_account: string;
  amount: number;
  type: string;
  voter: string;
  stake_authority: string;
  withdraw_authority: string;
  activation_epoch: number;
  deactivation_epoch: number;
}

// Token Types
export interface TokenMeta {
  address: string;
  name: string;
  symbol: string;
  icon: string;
  decimals: number;
  holder: number;
  creator: string;
  create_tx: string;
  created_time: number;
  first_mint_tx: string;
  first_mint_time: number;
  price: number;
  volume_24h: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_24h: number;
  supply: string;
  tag: string[];
  extensions: {
    website?: string;
    twitter?: string;
    telegram?: string;
    discord?: string;
    coingecko_id?: string;
  };
}

export interface TokenPrice {
  address: string;
  price: number;
  price_change_24h: number;
  volume_24h: number;
}

export interface TokenHolder {
  address: string;
  amount: number;
  decimals: number;
  owner: string;
  rank: number;
}

export interface TokenMarket {
  pool_id: string;
  program_id: string;
  token1: string;
  token2: string;
  token1_reserve: number;
  token2_reserve: number;
  lp_token: string;
  lp_amount: number;
  price: number;
  volume_24h: number;
  fee_24h: number;
  tvl: number;
  apy: number;
  created_time: number;
}

export interface TokenHistoricalData {
  time: number;
  price: number;
  volume: number;
}

// Transaction Types
export interface TransactionDetail {
  tx_hash: string;
  block_id: number;
  block_time: number;
  status: "Success" | "Fail";
  fee: number;
  signer: string[];
  program_ids: string[];
  parsed_instructions: ParsedInstruction[];
  inner_instructions: InnerInstruction[];
  token_transfers: TokenTransfer[];
  sol_transfers: SolTransfer[];
}

export interface ParsedInstruction {
  program_id: string;
  type: string;
  data: Record<string, unknown>;
}

export interface InnerInstruction {
  index: number;
  instructions: ParsedInstruction[];
}

export interface TokenTransfer {
  source: string;
  destination: string;
  token_address: string;
  token_decimals: number;
  amount: number;
  amount_str: string;
}

export interface SolTransfer {
  source: string;
  destination: string;
  amount: number;
}

// Block Types
export interface BlockDetail {
  block_id: number;
  block_time: number;
  block_hash: string;
  previous_block_hash: string;
  parent_slot: number;
  transactions_count: number;
  fee_rewards: number;
}

// NFT Types
export interface NFTActivity {
  block_id: number;
  block_time: number;
  tx_hash: string;
  type: string;
  from_address: string;
  to_address: string;
  token_address: string;
  collection: string;
  price: number;
  marketplace: string;
}

export interface NFTCollection {
  collection_id: string;
  name: string;
  symbol: string;
  image: string;
  floor_price: number;
  volume_24h: number;
  items: number;
  owners: number;
}

// Market Types
export interface MarketInfo {
  pool_id: string;
  program_id: string;
  token1: string;
  token2: string;
  token1_reserve: number;
  token2_reserve: number;
  lp_token: string;
  lp_amount: number;
  price: number;
  volume_24h: number;
  fee_24h: number;
  tvl: number;
  apy: number;
  created_time: number;
}

// Program Types
export interface ProgramInfo {
  program_id: string;
  name: string;
  type: string;
  transactions_24h: number;
  unique_users_24h: number;
}

// Pagination
export interface PaginationParams {
  page?: number;
  page_size?: number;
  sort_by?: string;
  sort_order?: "asc" | "desc";
}

// ============ Client ============

export class SolscanClient extends BaseClient {
  constructor(apiKey?: string) {
    super({
      baseUrl: "https://pro-api.solscan.io/v2.0",
      apiKey,
      timeout: 30000,
    });
  }

  // ========== Account APIs ==========

  async getAccountDetail(address: string): Promise<ApiResponse<AccountDetail>> {
    return this.request({
      path: "/account/detail",
      params: { address },
    });
  }

  async getAccountDecoded(address: string): Promise<ApiResponse<unknown>> {
    return this.request({
      path: "/account/decoded",
      params: { address },
    });
  }

  async getAccountTransfer(
    address: string,
    params?: PaginationParams & {
      token?: string;
      flow?: "in" | "out";
      from_time?: number;
      to_time?: number;
    }
  ): Promise<ApiResponse<Transfer[]>> {
    return this.request({
      path: "/account/transfer",
      params: { address, ...params },
    });
  }

  async getAccountDefiActivities(
    address: string,
    params?: PaginationParams & {
      platform?: string;
      activity_type?: string;
      from_time?: number;
      to_time?: number;
    }
  ): Promise<ApiResponse<DefiActivity[]>> {
    return this.request({
      path: "/account/defi/activities",
      params: { address, ...params },
    });
  }

  async getAccountBalanceChange(
    address: string,
    params?: PaginationParams & {
      token?: string;
      from_time?: number;
      to_time?: number;
    }
  ): Promise<ApiResponse<BalanceChange[]>> {
    return this.request({
      path: "/account/balance_change/activities",
      params: { address, ...params },
    });
  }

  async getAccountTransactions(
    address: string,
    params?: PaginationParams & {
      from_time?: number;
      to_time?: number;
    }
  ): Promise<ApiResponse<Transaction[]>> {
    return this.request({
      path: "/account/transactions",
      params: { address, ...params },
    });
  }

  async getAccountPortfolio(
    address: string,
    excludeLowScoreTokens = true
  ): Promise<ApiResponse<Portfolio>> {
    return this.request({
      path: "/account/portfolio",
      params: { 
        address, 
        exclude_low_score_tokens: excludeLowScoreTokens 
      },
    });
  }

  async getAccountTokenAccounts(
    address: string,
    params?: PaginationParams
  ): Promise<ApiResponse<TokenAccount[]>> {
    return this.request({
      path: "/account/token-accounts",
      params: { address, ...params },
    });
  }

  async getAccountStake(address: string): Promise<ApiResponse<StakeAccount[]>> {
    return this.request({
      path: "/account/stake",
      params: { address },
    });
  }

  async getAccountMetadata(address: string): Promise<ApiResponse<unknown>> {
    return this.request({
      path: "/account/metadata",
      params: { address },
    });
  }

  async getAccountMetadataMulti(
    addresses: string[]
  ): Promise<ApiResponse<unknown[]>> {
    return this.request({
      method: "POST",
      path: "/account/metadata/multi",
      body: { addresses },
    });
  }

  async getAccountLeaderboard(
    params?: PaginationParams
  ): Promise<ApiResponse<unknown[]>> {
    return this.request({
      path: "/account/leaderboard",
      params,
    });
  }

  // ========== Token APIs ==========

  async getTokenTransfer(
    address: string,
    params?: PaginationParams & {
      from_time?: number;
      to_time?: number;
    }
  ): Promise<ApiResponse<Transfer[]>> {
    return this.request({
      path: "/token/transfer",
      params: { address, ...params },
    });
  }

  async getTokenDefiActivities(
    address: string,
    params?: PaginationParams & {
      platform?: string;
      activity_type?: string;
    }
  ): Promise<ApiResponse<DefiActivity[]>> {
    return this.request({
      path: "/token/defi/activities",
      params: { address, ...params },
    });
  }

  async getTokenMarkets(
    address: string,
    params?: PaginationParams
  ): Promise<ApiResponse<TokenMarket[]>> {
    return this.request({
      path: "/token/markets",
      params: { address, ...params },
    });
  }

  async getTokenMeta(address: string): Promise<ApiResponse<TokenMeta>> {
    return this.request({
      path: "/token/meta",
      params: { address },
    });
  }

  async getTokenMetaMulti(
    addresses: string[]
  ): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      method: "POST",
      path: "/token/meta/multi",
      body: { addresses },
    });
  }

  async getTokenPrice(address: string): Promise<ApiResponse<TokenPrice>> {
    return this.request({
      path: "/token/price",
      params: { address },
    });
  }

  async getTokenPriceMulti(
    addresses: string[]
  ): Promise<ApiResponse<TokenPrice[]>> {
    return this.request({
      method: "POST",
      path: "/token/price/multi",
      body: { addresses },
    });
  }

  async getTokenHolders(
    address: string,
    params?: PaginationParams
  ): Promise<ApiResponse<TokenHolder[]>> {
    return this.request({
      path: "/token/holders",
      params: { address, ...params },
    });
  }

  async getTokenList(
    params?: PaginationParams & {
      sort_by?: "market_cap" | "volume" | "holder" | "price";
    }
  ): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      path: "/token/list",
      params,
    });
  }

  async getTokenTop(
    params?: PaginationParams
  ): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      path: "/token/top",
      params,
    });
  }

  async getTokenTrending(
    timeRange: "1h" | "24h" | "7d" | "30d" = "24h"
  ): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      path: "/token/trending",
      params: { time_range: timeRange },
    });
  }

  async getTokenLatest(
    params?: PaginationParams
  ): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      path: "/token/latest",
      params,
    });
  }

  async getTokenHistoricalData(
    address: string,
    params?: {
      time_from?: number;
      time_to?: number;
    }
  ): Promise<ApiResponse<TokenHistoricalData[]>> {
    return this.request({
      path: "/token/historical_data",
      params: { address, ...params },
    });
  }

  async searchToken(query: string): Promise<ApiResponse<TokenMeta[]>> {
    return this.request({
      path: "/token/search",
      params: { query },
    });
  }

  // ========== NFT APIs ==========

  async getNFTNew(
    params?: PaginationParams
  ): Promise<ApiResponse<unknown[]>> {
    return this.request({
      path: "/nft/new",
      params,
    });
  }

  async getNFTActivities(
    params?: PaginationParams & {
      collection?: string;
      type?: string;
    }
  ): Promise<ApiResponse<NFTActivity[]>> {
    return this.request({
      path: "/nft/activities",
      params,
    });
  }

  async getNFTCollectionLists(
    params?: PaginationParams & {
      sort_by?: "volume" | "floor_price" | "items";
    }
  ): Promise<ApiResponse<NFTCollection[]>> {
    return this.request({
      path: "/nft/collection/lists",
      params,
    });
  }

  async getNFTCollectionItems(
    collectionId: string,
    params?: PaginationParams
  ): Promise<ApiResponse<unknown[]>> {
    return this.request({
      path: "/nft/collection/items",
      params: { collection_id: collectionId, ...params },
    });
  }

  // ========== Transaction APIs ==========

  async getTransactionLast(limit = 10): Promise<ApiResponse<Transaction[]>> {
    return this.request({
      path: "/transaction/last",
      params: { limit },
    });
  }

  async getTransactionDetail(
    tx: string
  ): Promise<ApiResponse<TransactionDetail>> {
    return this.request({
      path: "/transaction/detail",
      params: { tx },
    });
  }

  async getTransactionDetailMulti(
    txs: string[]
  ): Promise<ApiResponse<TransactionDetail[]>> {
    return this.request({
      method: "POST",
      path: "/transaction/detail/multi",
      body: { txs },
    });
  }

  async getTransactionDecoded(
    tx: string
  ): Promise<ApiResponse<TransactionDetail>> {
    return this.request({
      path: "/transaction/decoded",
      params: { tx },
    });
  }

  async getTransactionDecodedMulti(
    txs: string[]
  ): Promise<ApiResponse<TransactionDetail[]>> {
    return this.request({
      method: "POST",
      path: "/transaction/decoded/multi",
      body: { txs },
    });
  }

  async getTransactionFees(
    tx: string
  ): Promise<ApiResponse<{ fee: number; priority_fee: number }>> {
    return this.request({
      path: "/transaction/fees",
      params: { tx },
    });
  }

  // ========== Block APIs ==========

  async getBlockLast(limit = 10): Promise<ApiResponse<BlockDetail[]>> {
    return this.request({
      path: "/block/last",
      params: { limit },
    });
  }

  async getBlockTransactions(
    block: number,
    params?: PaginationParams
  ): Promise<ApiResponse<Transaction[]>> {
    return this.request({
      path: "/block/transactions",
      params: { block, ...params },
    });
  }

  async getBlockDetail(block: number): Promise<ApiResponse<BlockDetail>> {
    return this.request({
      path: "/block/detail",
      params: { block },
    });
  }

  // ========== Market APIs ==========

  async getMarketListing(
    params?: PaginationParams & {
      program_id?: string;
      token?: string;
    }
  ): Promise<ApiResponse<MarketInfo[]>> {
    return this.request({
      path: "/market/listing",
      params,
    });
  }

  async getMarketInfo(poolId: string): Promise<ApiResponse<MarketInfo>> {
    return this.request({
      path: "/market/info",
      params: { pool_id: poolId },
    });
  }

  async getMarketHistorical(
    poolId: string,
    params?: {
      time_from?: number;
      time_to?: number;
    }
  ): Promise<ApiResponse<unknown[]>> {
    return this.request({
      path: "/market/historical",
      params: { pool_id: poolId, ...params },
    });
  }

  // ========== Program APIs ==========

  async getProgramList(
    params?: PaginationParams
  ): Promise<ApiResponse<ProgramInfo[]>> {
    return this.request({
      path: "/program/list",
      params,
    });
  }

  async getProgramPopular(): Promise<ApiResponse<ProgramInfo[]>> {
    return this.request({
      path: "/program/popular",
    });
  }

  async getProgramAnalytics(
    programId: string
  ): Promise<ApiResponse<unknown>> {
    return this.request({
      path: "/program/analytics",
      params: { program_id: programId },
    });
  }

  // ========== Monitoring APIs ==========

  async getMonitorUsage(): Promise<ApiResponse<{
    used: number;
    limit: number;
    reset_time: number;
  }>> {
    return this.request({
      path: "/monitor/usage",
    });
  }

  // ========== Chain Information (Public API) ==========

  async getChainInfo(): Promise<ApiResponse<{
    block_height: number;
    current_epoch: number;
    absolute_slot: number;
    transaction_count: number;
  }>> {
    // This uses the public API
    const publicClient = new BaseClient({
      baseUrl: "https://public-api.solscan.io",
      timeout: 30000,
    });
    return publicClient["request"]({
      path: "/chaininfo",
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getMonitorUsage();
      return { status: "healthy", latency: Date.now() - start };
    } catch {
      return { status: "unhealthy", latency: Date.now() - start };
    }
  }
}

// ============ Public API Client (No Auth Required) ============

/**
 * Solscan Public API Client
 * 
 * Free API with limited endpoints. No API key required.
 * Base URL: https://public-api.solscan.io
 * Rate Limit: 150 requests / 30 seconds, 100k requests / day
 * 
 * Reference: https://github.com/DerZwergGimli/solscan-api
 */
export class SolscanPublicClient extends BaseClient {
  constructor() {
    super({
      baseUrl: "https://public-api.solscan.io",
      timeout: 30000,
    });
  }

  // Override request to not require API key
  protected override async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: unknown;
  }): Promise<T> {
    const { method = "GET", path, params, body } = options;
    
    const url = new URL(`${this.config.baseUrl}${path}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  // ========== Block APIs ==========

  async getBlockLast(limit = 10): Promise<unknown[]> {
    return this.request({
      path: "/block/last",
      params: { limit },
    });
  }

  async getBlockTransactions(
    block: number,
    params?: { offset?: number; limit?: number }
  ): Promise<unknown[]> {
    return this.request({
      path: "/block/transactions",
      params: { block, ...params },
    });
  }

  async getBlockDetail(block: number): Promise<unknown> {
    return this.request({
      path: `/block/${block}`,
    });
  }

  // ========== Transaction APIs ==========

  async getTransactionLast(limit = 10): Promise<unknown[]> {
    return this.request({
      path: "/transaction/last",
      params: { limit },
    });
  }

  async getTransactionDetail(signature: string): Promise<unknown> {
    return this.request({
      path: `/transaction/${signature}`,
    });
  }

  // ========== Account APIs ==========

  async getAccountTokens(account: string): Promise<unknown[]> {
    return this.request({
      path: "/account/tokens",
      params: { account },
    });
  }

  async getAccountTransactions(
    account: string,
    params?: { beforeHash?: string; limit?: number }
  ): Promise<unknown[]> {
    return this.request({
      path: "/account/transactions",
      params: { account, ...params },
    });
  }

  async getAccountStakeAccounts(account: string): Promise<unknown[]> {
    return this.request({
      path: "/account/stakeAccounts",
      params: { account },
    });
  }

  async getAccountSplTransfers(
    account: string,
    params?: { offset?: number; limit?: number; fromTime?: number; toTime?: number }
  ): Promise<unknown[]> {
    return this.request({
      path: "/account/splTransfers",
      params: { account, ...params },
    });
  }

  async getAccountSolTransfers(
    account: string,
    params?: { offset?: number; limit?: number; fromTime?: number; toTime?: number }
  ): Promise<unknown[]> {
    return this.request({
      path: "/account/solTransfers",
      params: { account, ...params },
    });
  }

  async getAccountInfo(account: string): Promise<unknown> {
    return this.request({
      path: `/account/${account}`,
    });
  }

  // ========== Token APIs ==========

  async getTokenHolders(
    tokenAddress: string,
    params?: { offset?: number; limit?: number }
  ): Promise<unknown[]> {
    return this.request({
      path: "/token/holders",
      params: { tokenAddress, ...params },
    });
  }

  async getTokenMeta(tokenAddress: string): Promise<unknown> {
    return this.request({
      path: "/token/meta",
      params: { tokenAddress },
    });
  }

  // ========== Market APIs ==========

  async getMarketToken(tokenAddress: string): Promise<unknown> {
    return this.request({
      path: `/market/token/${tokenAddress}`,
    });
  }

  // ========== Chain Info ==========

  async getChainInfo(): Promise<{
    blockHeight: number;
    currentEpoch: number;
    absoluteSlot: number;
    transactionCount: number;
  }> {
    return this.request({
      path: "/chaininfo",
    });
  }
}
