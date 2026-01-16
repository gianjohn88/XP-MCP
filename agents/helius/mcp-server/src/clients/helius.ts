/**
 * Helius API Client
 * 
 * Complete coverage of Helius APIs:
 * - DAS (Digital Asset Standard)
 * - Enhanced Transactions
 * - RPC Enhanced Methods
 * - Webhooks
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface Asset {
  interface: string;
  id: string;
  content: {
    $schema?: string;
    json_uri?: string;
    files?: Array<{
      uri: string;
      cdn_uri?: string;
      mime?: string;
    }>;
    metadata: {
      name: string;
      symbol: string;
      description?: string;
      attributes?: Array<{
        trait_type: string;
        value: string | number;
      }>;
    };
    links?: {
      external_url?: string;
      image?: string;
      animation_url?: string;
    };
  };
  authorities?: Array<{
    address: string;
    scopes: string[];
  }>;
  compression?: {
    eligible: boolean;
    compressed: boolean;
    data_hash: string;
    creator_hash: string;
    asset_hash: string;
    tree: string;
    seq: number;
    leaf_id: number;
  };
  grouping?: Array<{
    group_key: string;
    group_value: string;
  }>;
  royalty?: {
    royalty_model: string;
    target: string | null;
    percent: number;
    basis_points: number;
    primary_sale_happened: boolean;
    locked: boolean;
  };
  creators?: Array<{
    address: string;
    share: number;
    verified: boolean;
  }>;
  ownership: {
    frozen: boolean;
    delegated: boolean;
    delegate: string | null;
    ownership_model: string;
    owner: string;
  };
  supply?: {
    print_max_supply: number;
    print_current_supply: number;
    edition_nonce: number | null;
  };
  mutable: boolean;
  burnt: boolean;
  token_info?: {
    symbol: string;
    balance: number;
    supply: number;
    decimals: number;
    token_program: string;
    associated_token_address: string;
    price_info?: {
      price_per_token: number;
      total_price: number;
      currency: string;
    };
  };
}

export interface AssetList {
  total: number;
  limit: number;
  page: number;
  items: Asset[];
  nativeBalance?: {
    lamports: number;
    price_per_sol: number;
    total_price: number;
  };
}

export interface EnhancedTransaction {
  signature: string;
  slot: number;
  timestamp: number;
  type: string;
  source: string;
  fee: number;
  feePayer: string;
  nativeTransfers: Array<{
    fromUserAccount: string;
    toUserAccount: string;
    amount: number;
  }>;
  tokenTransfers: Array<{
    fromUserAccount: string;
    toUserAccount: string;
    fromTokenAccount: string;
    toTokenAccount: string;
    tokenAmount: number;
    mint: string;
    tokenStandard: string;
  }>;
  accountData: Array<{
    account: string;
    nativeBalanceChange: number;
    tokenBalanceChanges: Array<{
      userAccount: string;
      tokenAccount: string;
      mint: string;
      rawTokenAmount: {
        tokenAmount: string;
        decimals: number;
      };
    }>;
  }>;
  description: string;
}

export interface Webhook {
  webhookID: string;
  wallet: string;
  webhookURL: string;
  transactionTypes: string[];
  accountAddresses: string[];
  webhookType: string;
  authHeader?: string;
}

export interface AssetProof {
  root: string;
  proof: string[];
  node_index: number;
  leaf: string;
  tree_id: string;
}

export interface TokenAccount {
  address: string;
  mint: string;
  owner: string;
  amount: number;
  delegated_amount: number;
  frozen: boolean;
}

export interface PriorityFeeEstimate {
  priorityFeeEstimate: number;
  priorityFeeLevels?: {
    min: number;
    low: number;
    medium: number;
    high: number;
    veryHigh: number;
    unsafeMax: number;
  };
}

// ============ Display Options ============

export interface DisplayOptions {
  showFungible?: boolean;
  showNativeBalance?: boolean;
  showInscription?: boolean;
  showCollectionMetadata?: boolean;
}

// ============ Client ============

export class HeliusClient extends BaseClient {
  constructor(apiKey: string) {
    super({ apiKey });
  }

  // ========== DAS API ==========

  async getAsset(id: string): Promise<Asset> {
    return this.rpcRequest('getAsset', { id });
  }

  async getAssetBatch(ids: string[]): Promise<Asset[]> {
    return this.rpcRequest('getAssetBatch', { ids });
  }

  async getAssetsByOwner(params: {
    ownerAddress: string;
    page?: number;
    limit?: number;
    sortBy?: { sortBy: string; sortDirection: string };
    before?: string;
    after?: string;
    displayOptions?: DisplayOptions;
  }): Promise<AssetList> {
    return this.rpcRequest('getAssetsByOwner', params);
  }

  async getAssetsByCreator(params: {
    creatorAddress: string;
    onlyVerified?: boolean;
    page?: number;
    limit?: number;
    sortBy?: { sortBy: string; sortDirection: string };
    before?: string;
    after?: string;
    displayOptions?: DisplayOptions;
  }): Promise<AssetList> {
    return this.rpcRequest('getAssetsByCreator', params);
  }

  async getAssetsByAuthority(params: {
    authorityAddress: string;
    page?: number;
    limit?: number;
    sortBy?: { sortBy: string; sortDirection: string };
    before?: string;
    after?: string;
    displayOptions?: DisplayOptions;
  }): Promise<AssetList> {
    return this.rpcRequest('getAssetsByAuthority', params);
  }

  async getAssetsByGroup(params: {
    groupKey: string;
    groupValue: string;
    page?: number;
    limit?: number;
    sortBy?: { sortBy: string; sortDirection: string };
    before?: string;
    after?: string;
    displayOptions?: DisplayOptions;
  }): Promise<AssetList> {
    return this.rpcRequest('getAssetsByGroup', params);
  }

  async searchAssets(params: {
    ownerAddress?: string;
    creatorAddress?: string;
    creatorVerified?: boolean;
    authorityAddress?: string;
    grouping?: [string, string];
    delegate?: string;
    frozen?: boolean;
    supply?: number;
    supplyMint?: string;
    compressed?: boolean;
    compressible?: boolean;
    royaltyTargetType?: string;
    royaltyTarget?: string;
    royaltyAmount?: number;
    burnt?: boolean;
    sortBy?: { sortBy: string; sortDirection: string };
    limit?: number;
    page?: number;
    before?: string;
    after?: string;
    jsonUri?: string;
    displayOptions?: DisplayOptions;
  }): Promise<AssetList> {
    return this.rpcRequest('searchAssets', params);
  }

  async getAssetProof(id: string): Promise<AssetProof> {
    return this.rpcRequest('getAssetProof', { id });
  }

  async getAssetProofBatch(ids: string[]): Promise<Record<string, AssetProof>> {
    return this.rpcRequest('getAssetProofBatch', { ids });
  }

  async getSignaturesForAsset(params: {
    id: string;
    page?: number;
    limit?: number;
    sortDirection?: string;
    before?: string;
    after?: string;
  }): Promise<{ total: number; limit: number; page: number; items: string[][] }> {
    return this.rpcRequest('getSignaturesForAsset', params);
  }

  async getTokenAccounts(params: {
    owner?: string;
    mint?: string;
    page?: number;
    limit?: number;
    displayOptions?: DisplayOptions;
  }): Promise<{ total: number; limit: number; page: number; token_accounts: TokenAccount[] }> {
    return this.rpcRequest('getTokenAccounts', params);
  }

  async getNftEditions(params: {
    mint: string;
    page?: number;
    limit?: number;
  }): Promise<{ total: number; limit: number; page: number; editions: unknown[] }> {
    return this.rpcRequest('getNftEditions', params);
  }

  // ========== Enhanced Transactions API ==========

  async parseTransactions(signatures: string[]): Promise<EnhancedTransaction[]> {
    return this.apiRequest({
      method: 'POST',
      path: '/transactions',
      body: { transactions: signatures },
    });
  }

  async getParsedTransactionHistory(params: {
    address: string;
    type?: string;
    source?: string;
    before?: string;
    until?: string;
    limit?: number;
  }): Promise<EnhancedTransaction[]> {
    const { address, ...queryParams } = params;
    return this.apiRequest({
      method: 'GET',
      path: `/addresses/${address}/transactions`,
      params: queryParams,
    });
  }

  // ========== RPC Enhanced Methods ==========

  async getPriorityFeeEstimate(params: {
    accountKeys?: string[];
    options?: {
      priorityLevel?: 'Min' | 'Low' | 'Medium' | 'High' | 'VeryHigh' | 'UnsafeMax';
      includeAllPriorityFeeLevels?: boolean;
      transactionEncoding?: string;
      lookbackSlots?: number;
    };
  }): Promise<PriorityFeeEstimate> {
    return this.rpcRequest('getPriorityFeeEstimate', params);
  }

  async getTransactionsForAddress(params: {
    address: string;
    options?: {
      limit?: number;
      before?: string;
      until?: string;
    };
  }): Promise<unknown[]> {
    return this.rpcRequest('getTransactionsForAddress', params);
  }

  // ========== Webhook API ==========

  async getAllWebhooks(): Promise<Webhook[]> {
    return this.apiRequest({
      method: 'GET',
      path: '/webhooks',
    });
  }

  async getWebhook(webhookId: string): Promise<Webhook> {
    return this.apiRequest({
      method: 'GET',
      path: `/webhooks/${webhookId}`,
    });
  }

  async createWebhook(params: {
    webhookURL: string;
    transactionTypes: string[];
    accountAddresses: string[];
    webhookType?: 'enhanced' | 'raw' | 'discord';
    authHeader?: string;
  }): Promise<Webhook> {
    return this.apiRequest({
      method: 'POST',
      path: '/webhooks',
      body: params,
    });
  }

  async editWebhook(
    webhookId: string,
    params: {
      webhookURL?: string;
      transactionTypes?: string[];
      accountAddresses?: string[];
      webhookType?: 'enhanced' | 'raw' | 'discord';
      authHeader?: string;
    }
  ): Promise<Webhook> {
    return this.apiRequest({
      method: 'PUT',
      path: `/webhooks/${webhookId}`,
      body: params,
    });
  }

  async deleteWebhook(webhookId: string): Promise<void> {
    return this.apiRequest({
      method: 'DELETE',
      path: `/webhooks/${webhookId}`,
    });
  }

  async appendAddressesToWebhook(
    webhookId: string,
    addresses: string[]
  ): Promise<Webhook> {
    const webhook = await this.getWebhook(webhookId);
    const newAddresses = [...new Set([...webhook.accountAddresses, ...addresses])];
    return this.editWebhook(webhookId, { accountAddresses: newAddresses });
  }

  async removeAddressesFromWebhook(
    webhookId: string,
    addresses: string[]
  ): Promise<Webhook> {
    const webhook = await this.getWebhook(webhookId);
    const newAddresses = webhook.accountAddresses.filter(
      (addr) => !addresses.includes(addr)
    );
    return this.editWebhook(webhookId, { accountAddresses: newAddresses });
  }

  // ========== Name Service ==========

  async getNames(address: string): Promise<string[]> {
    return this.apiRequest({
      method: 'GET',
      path: `/addresses/${address}/names`,
    });
  }

  // ========== Balances ==========

  async getBalances(address: string): Promise<{
    nativeBalance: number;
    tokens: Array<{
      mint: string;
      amount: number;
      decimals: number;
      tokenAccount: string;
    }>;
  }> {
    return this.apiRequest({
      method: 'GET',
      path: `/addresses/${address}/balances`,
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.rpcRequest('getHealth', {});
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
