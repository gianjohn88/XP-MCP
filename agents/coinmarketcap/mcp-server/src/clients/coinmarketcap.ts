/**
 * CoinMarketCap API Client
 * 
 * Reference: https://coinmarketcap.com/api/documentation/v1/
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface CryptocurrencyMap {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  rank: number;
  is_active: number;
  first_historical_data: string;
  last_historical_data: string;
  platform: {
    id: number;
    name: string;
    symbol: string;
    slug: string;
    token_address: string;
  } | null;
}

export interface CryptocurrencyListing {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  num_market_pairs: number;
  date_added: string;
  tags: string[];
  max_supply: number | null;
  circulating_supply: number;
  total_supply: number;
  cmc_rank: number;
  last_updated: string;
  quote: Record<string, {
    price: number;
    volume_24h: number;
    volume_change_24h: number;
    percent_change_1h: number;
    percent_change_24h: number;
    percent_change_7d: number;
    percent_change_30d: number;
    market_cap: number;
    market_cap_dominance: number;
    fully_diluted_market_cap: number;
    last_updated: string;
  }>;
}

export interface CryptocurrencyMetadata {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  category: string;
  description: string;
  logo: string;
  subreddit: string;
  tags: string[];
  urls: {
    website: string[];
    twitter: string[];
    reddit: string[];
    source_code: string[];
    explorer: string[];
  };
  platform: {
    id: number;
    name: string;
    symbol: string;
    token_address: string;
  } | null;
  date_added: string;
}

export interface GlobalMetrics {
  active_cryptocurrencies: number;
  total_cryptocurrencies: number;
  active_market_pairs: number;
  active_exchanges: number;
  total_exchanges: number;
  eth_dominance: number;
  btc_dominance: number;
  quote: Record<string, {
    total_market_cap: number;
    total_volume_24h: number;
    altcoin_market_cap: number;
    altcoin_volume_24h: number;
    last_updated: string;
  }>;
  last_updated: string;
}

export interface KeyInfo {
  plan: {
    credit_limit_daily: number;
    credit_limit_daily_reset: string;
    credit_limit_monthly: number;
    credit_limit_monthly_reset: string;
    rate_limit_minute: number;
  };
  usage: {
    current_minute: {
      requests_made: number;
      requests_left: number;
    };
    current_day: {
      credits_used: number;
      credits_left: number;
    };
    current_month: {
      credits_used: number;
      credits_left: number;
    };
  };
}

// ============ Client ============

export class CoinMarketCapClient extends BaseClient {
  constructor(apiKey?: string, sandbox = false) {
    super({ apiKey, sandbox });
  }

  // ========== Cryptocurrency Endpoints ==========

  async getMap(params?: {
    start?: number;
    limit?: number;
    sort?: string;
    symbol?: string;
    aux?: string;
  }): Promise<CryptocurrencyMap[]> {
    return this.request({
      path: '/v1/cryptocurrency/map',
      params,
    });
  }

  async getMetadata(params: {
    id?: string;
    slug?: string;
    symbol?: string;
    aux?: string;
  }): Promise<Record<string, CryptocurrencyMetadata>> {
    return this.request({
      path: '/v2/cryptocurrency/info',
      params,
    });
  }

  async getListings(params?: {
    start?: number;
    limit?: number;
    price_min?: number;
    price_max?: number;
    market_cap_min?: number;
    market_cap_max?: number;
    volume_24h_min?: number;
    volume_24h_max?: number;
    convert?: string;
    sort?: string;
    sort_dir?: string;
    cryptocurrency_type?: string;
    tag?: string;
  }): Promise<CryptocurrencyListing[]> {
    return this.request({
      path: '/v1/cryptocurrency/listings/latest',
      params,
    });
  }

  async getQuotes(params: {
    id?: string;
    slug?: string;
    symbol?: string;
    convert?: string;
    aux?: string;
  }): Promise<Record<string, CryptocurrencyListing>> {
    return this.request({
      path: '/v2/cryptocurrency/quotes/latest',
      params,
    });
  }

  async getMarketPairs(params: {
    id?: string;
    slug?: string;
    symbol?: string;
    start?: number;
    limit?: number;
    convert?: string;
  }): Promise<{
    id: number;
    name: string;
    symbol: string;
    num_market_pairs: number;
    market_pairs: Array<{
      exchange: { id: number; name: string; slug: string };
      market_id: number;
      market_pair: string;
      category: string;
      fee_type: string;
      quote: Record<string, { price: number; volume_24h: number }>;
    }>;
  }> {
    return this.request({
      path: '/v2/cryptocurrency/market-pairs/latest',
      params,
    });
  }

  async getOHLCVLatest(params: {
    id?: string;
    symbol?: string;
    convert?: string;
  }): Promise<Record<string, {
    id: number;
    name: string;
    symbol: string;
    quote: Record<string, {
      open: number;
      high: number;
      low: number;
      close: number;
      volume: number;
      market_cap: number;
      timestamp: string;
    }>;
  }>> {
    return this.request({
      path: '/v2/cryptocurrency/ohlcv/latest',
      params,
    });
  }

  async getOHLCVHistorical(params: {
    id?: string;
    slug?: string;
    symbol?: string;
    time_start?: string;
    time_end?: string;
    time_period?: string;
    interval?: string;
    convert?: string;
  }): Promise<{
    id: number;
    name: string;
    symbol: string;
    quotes: Array<{
      time_open: string;
      time_close: string;
      quote: Record<string, {
        open: number;
        high: number;
        low: number;
        close: number;
        volume: number;
        market_cap: number;
        timestamp: string;
      }>;
    }>;
  }> {
    return this.request({
      path: '/v2/cryptocurrency/ohlcv/historical',
      params,
    });
  }

  async getCategories(params?: {
    start?: number;
    limit?: number;
    id?: string;
    slug?: string;
    symbol?: string;
  }): Promise<Array<{
    id: string;
    name: string;
    title: string;
    description: string;
    num_tokens: number;
    avg_price_change: number;
    market_cap: number;
    market_cap_change: number;
    volume: number;
    volume_change: number;
    last_updated: string;
  }>> {
    return this.request({
      path: '/v1/cryptocurrency/categories',
      params,
    });
  }

  async getCategory(params: {
    id: string;
    start?: number;
    limit?: number;
    convert?: string;
  }): Promise<{
    id: string;
    name: string;
    title: string;
    description: string;
    num_tokens: number;
    coins: CryptocurrencyListing[];
  }> {
    return this.request({
      path: '/v1/cryptocurrency/category',
      params,
    });
  }

  async getTrending(params?: {
    start?: number;
    limit?: number;
    time_period?: string;
    convert?: string;
  }): Promise<CryptocurrencyListing[]> {
    return this.request({
      path: '/v1/cryptocurrency/trending/latest',
      params,
    });
  }

  // ========== Exchange Endpoints ==========

  async getExchangeMap(params?: {
    start?: number;
    limit?: number;
    sort?: string;
    aux?: string;
    crypto_id?: string;
  }): Promise<Array<{
    id: number;
    name: string;
    slug: string;
    is_active: number;
    first_historical_data: string;
    last_historical_data: string;
  }>> {
    return this.request({
      path: '/v1/exchange/map',
      params,
    });
  }

  async getExchangeMetadata(params: {
    id?: string;
    slug?: string;
    aux?: string;
  }): Promise<Record<string, {
    id: number;
    name: string;
    slug: string;
    logo: string;
    description: string;
    date_launched: string;
    urls: {
      website: string[];
      twitter: string[];
      blog: string[];
      chat: string[];
      fee: string[];
    };
  }>> {
    return this.request({
      path: '/v1/exchange/info',
      params,
    });
  }

  async getExchangeListings(params?: {
    start?: number;
    limit?: number;
    sort?: string;
    sort_dir?: string;
    market_type?: string;
    convert?: string;
  }): Promise<Array<{
    id: number;
    name: string;
    slug: string;
    num_market_pairs: number;
    traffic_score: number;
    rank: number;
    exchange_score: number;
    liquidity_score: number;
    last_updated: string;
    quote: Record<string, {
      volume_24h: number;
      volume_24h_adjusted: number;
      percent_change_volume_24h: number;
    }>;
  }>> {
    return this.request({
      path: '/v1/exchange/listings/latest',
      params,
    });
  }

  // ========== Global Metrics ==========

  async getGlobalMetrics(params?: {
    convert?: string;
  }): Promise<GlobalMetrics> {
    return this.request({
      path: '/v1/global-metrics/quotes/latest',
      params,
    });
  }

  // ========== Tools ==========

  async priceConversion(params: {
    amount: number;
    id?: string;
    symbol?: string;
    convert: string;
  }): Promise<{
    id: number;
    symbol: string;
    name: string;
    amount: number;
    last_updated: string;
    quote: Record<string, {
      price: number;
      last_updated: string;
    }>;
  }> {
    return this.request({
      path: '/v2/tools/price-conversion',
      params,
    });
  }

  async getFiatMap(params?: {
    start?: number;
    limit?: number;
    include_metals?: boolean;
  }): Promise<Array<{
    id: number;
    name: string;
    sign: string;
    symbol: string;
  }>> {
    return this.request({
      path: '/v1/fiat/map',
      params,
    });
  }

  // ========== Key Info ==========

  async getKeyInfo(): Promise<KeyInfo> {
    return this.request({
      path: '/v1/key/info',
    });
  }

  // ========== Health Check ==========

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getKeyInfo();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
