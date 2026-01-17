/**
 * CoinGecko API Client
 * 
 * Reference: https://docs.coingecko.com/
 */

import { BaseClient, ClientConfig } from "./base.js";

// ============ Types ============

export interface SimplePrice {
  [coinId: string]: {
    [currency: string]: number;
  };
}

export interface CoinMarket {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  max_supply: number;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  last_updated: string;
  sparkline_in_7d?: { price: number[] };
}

export interface CoinDetails {
  id: string;
  symbol: string;
  name: string;
  categories: string[];
  description: { en: string };
  links: {
    homepage: string[];
    blockchain_site: string[];
    twitter_screen_name: string;
    subreddit_url: string;
  };
  image: { thumb: string; small: string; large: string };
  market_cap_rank: number;
  market_data: {
    current_price: Record<string, number>;
    market_cap: Record<string, number>;
    total_volume: Record<string, number>;
    price_change_percentage_24h: number;
    price_change_percentage_7d: number;
    price_change_percentage_30d: number;
    circulating_supply: number;
    total_supply: number;
    max_supply: number;
  };
  last_updated: string;
}

export interface MarketChart {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}

export interface Trending {
  coins: Array<{
    item: {
      id: string;
      coin_id: number;
      name: string;
      symbol: string;
      market_cap_rank: number;
      thumb: string;
      price_btc: number;
      score: number;
    };
  }>;
}

export interface GlobalData {
  data: {
    active_cryptocurrencies: number;
    markets: number;
    total_market_cap: Record<string, number>;
    total_volume: Record<string, number>;
    market_cap_percentage: Record<string, number>;
    market_cap_change_percentage_24h_usd: number;
    updated_at: number;
  };
}

// ============ Client ============

export class CoinGeckoClient extends BaseClient {
  constructor(apiKey?: string, pro = false) {
    super({ apiKey, pro });
  }

  // ========== Simple Endpoints ==========

  async getPrice(params: {
    ids: string;
    vs_currencies: string;
    include_market_cap?: boolean;
    include_24hr_vol?: boolean;
    include_24hr_change?: boolean;
    include_last_updated_at?: boolean;
  }): Promise<SimplePrice> {
    return this.request({
      path: '/simple/price',
      params,
    });
  }

  async getTokenPrice(params: {
    platform: string;
    contract_addresses: string;
    vs_currencies: string;
    include_market_cap?: boolean;
    include_24hr_vol?: boolean;
    include_24hr_change?: boolean;
  }): Promise<SimplePrice> {
    return this.request({
      path: `/simple/token_price/${params.platform}`,
      params: {
        contract_addresses: params.contract_addresses,
        vs_currencies: params.vs_currencies,
        include_market_cap: params.include_market_cap,
        include_24hr_vol: params.include_24hr_vol,
        include_24hr_change: params.include_24hr_change,
      },
    });
  }

  async getSupportedVsCurrencies(): Promise<string[]> {
    return this.request({ path: '/simple/supported_vs_currencies' });
  }

  // ========== Coins Endpoints ==========

  async getCoinsList(params?: {
    include_platform?: boolean;
  }): Promise<Array<{ id: string; symbol: string; name: string; platforms?: Record<string, string> }>> {
    return this.request({
      path: '/coins/list',
      params,
    });
  }

  async getCoinsMarkets(params: {
    vs_currency: string;
    ids?: string;
    category?: string;
    order?: string;
    per_page?: number;
    page?: number;
    sparkline?: boolean;
    price_change_percentage?: string;
  }): Promise<CoinMarket[]> {
    return this.request({
      path: '/coins/markets',
      params,
    });
  }

  async getCoin(params: {
    id: string;
    localization?: boolean;
    tickers?: boolean;
    market_data?: boolean;
    community_data?: boolean;
    developer_data?: boolean;
    sparkline?: boolean;
  }): Promise<CoinDetails> {
    return this.request({
      path: `/coins/${params.id}`,
      params: {
        localization: params.localization,
        tickers: params.tickers,
        market_data: params.market_data,
        community_data: params.community_data,
        developer_data: params.developer_data,
        sparkline: params.sparkline,
      },
    });
  }

  async getCoinTickers(params: {
    id: string;
    exchange_ids?: string;
    include_exchange_logo?: boolean;
    page?: number;
    order?: string;
  }): Promise<{
    name: string;
    tickers: Array<{
      base: string;
      target: string;
      market: { name: string; identifier: string };
      last: number;
      volume: number;
      converted_last: Record<string, number>;
      converted_volume: Record<string, number>;
      trust_score: string;
      bid_ask_spread_percentage: number;
      timestamp: string;
      last_traded_at: string;
      last_fetch_at: string;
      is_anomaly: boolean;
      is_stale: boolean;
      trade_url: string;
    }>;
  }> {
    return this.request({
      path: `/coins/${params.id}/tickers`,
      params: {
        exchange_ids: params.exchange_ids,
        include_exchange_logo: params.include_exchange_logo,
        page: params.page,
        order: params.order,
      },
    });
  }

  async getCoinHistory(params: {
    id: string;
    date: string;
    localization?: boolean;
  }): Promise<{
    id: string;
    symbol: string;
    name: string;
    market_data: {
      current_price: Record<string, number>;
      market_cap: Record<string, number>;
      total_volume: Record<string, number>;
    };
  }> {
    return this.request({
      path: `/coins/${params.id}/history`,
      params: {
        date: params.date,
        localization: params.localization,
      },
    });
  }

  async getCoinMarketChart(params: {
    id: string;
    vs_currency: string;
    days: string;
    interval?: string;
  }): Promise<MarketChart> {
    return this.request({
      path: `/coins/${params.id}/market_chart`,
      params: {
        vs_currency: params.vs_currency,
        days: params.days,
        interval: params.interval,
      },
    });
  }

  async getCoinOHLC(params: {
    id: string;
    vs_currency: string;
    days: string;
  }): Promise<[number, number, number, number, number][]> {
    return this.request({
      path: `/coins/${params.id}/ohlc`,
      params: {
        vs_currency: params.vs_currency,
        days: params.days,
      },
    });
  }

  // ========== Categories ==========

  async getCategoriesList(): Promise<Array<{ category_id: string; name: string }>> {
    return this.request({ path: '/coins/categories/list' });
  }

  async getCategories(params?: {
    order?: string;
  }): Promise<Array<{
    id: string;
    name: string;
    market_cap: number;
    market_cap_change_24h: number;
    content: string;
    top_3_coins: string[];
    volume_24h: number;
    updated_at: string;
  }>> {
    return this.request({
      path: '/coins/categories',
      params,
    });
  }

  // ========== Exchanges ==========

  async getExchanges(params?: {
    per_page?: number;
    page?: number;
  }): Promise<Array<{
    id: string;
    name: string;
    year_established: number;
    country: string;
    trust_score: number;
    trust_score_rank: number;
    trade_volume_24h_btc: number;
    trade_volume_24h_btc_normalized: number;
  }>> {
    return this.request({
      path: '/exchanges',
      params,
    });
  }

  async getExchange(id: string): Promise<{
    name: string;
    year_established: number;
    country: string;
    description: string;
    url: string;
    image: string;
    trust_score: number;
    trust_score_rank: number;
    trade_volume_24h_btc: number;
    tickers: Array<{
      base: string;
      target: string;
      last: number;
      volume: number;
    }>;
  }> {
    return this.request({ path: `/exchanges/${id}` });
  }

  async getExchangeTickers(params: {
    id: string;
    coin_ids?: string;
    include_exchange_logo?: boolean;
    page?: number;
  }): Promise<{
    name: string;
    tickers: Array<{
      base: string;
      target: string;
      last: number;
      volume: number;
      converted_last: Record<string, number>;
      converted_volume: Record<string, number>;
    }>;
  }> {
    return this.request({
      path: `/exchanges/${params.id}/tickers`,
      params: {
        coin_ids: params.coin_ids,
        include_exchange_logo: params.include_exchange_logo,
        page: params.page,
      },
    });
  }

  // ========== Trending ==========

  async getTrending(): Promise<Trending> {
    return this.request({ path: '/search/trending' });
  }

  // ========== Global ==========

  async getGlobal(): Promise<GlobalData> {
    return this.request({ path: '/global' });
  }

  async getGlobalDefi(): Promise<{
    data: {
      defi_market_cap: string;
      eth_market_cap: string;
      defi_to_eth_ratio: string;
      trading_volume_24h: string;
      defi_dominance: string;
      top_coin_name: string;
      top_coin_defi_dominance: number;
    };
  }> {
    return this.request({ path: '/global/decentralized_finance_defi' });
  }

  // ========== Utility ==========

  async ping(): Promise<{ gecko_says: string }> {
    return this.request({ path: '/ping' });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.ping();
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
