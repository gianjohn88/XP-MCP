/**
 * Gamma API Client
 * 
 * Market discovery, metadata, events, and categories.
 * Base URL: https://gamma-api.polymarket.com
 */

import { BaseClient, ClientConfig, AuthConfig } from "./base.js";
import { Cache } from "./cache.js";
import { RateLimiter } from "./rate-limiter.js";
import { Logger } from "./logger.js";

// ============ Types ============

export interface Market {
  id: string;
  question: string;
  description: string;
  outcomes: string[];
  outcomePrices: string[];
  volume: string;
  volumeNum: number;
  liquidity: string;
  liquidityNum: number;
  startDate: string;
  endDate: string;
  status: "open" | "resolved" | "closed";
  resolvedOutcome?: string;
  conditionId: string;
  questionId: string;
  slug: string;
  category: string;
  tags: string[];
  image: string;
  icon: string;
  active: boolean;
  closed: boolean;
  archived: boolean;
  new: boolean;
  featured: boolean;
  restricted: boolean;
  groupItemTitle?: string;
  groupItemThreshold?: number;
  enableOrderBook: boolean;
  tokens: MarketToken[];
  rewards: MarketRewards;
  createdAt: string;
  updatedAt: string;
}

export interface MarketToken {
  token_id: string;
  outcome: string;
  price: string;
  winner: boolean;
}

export interface MarketRewards {
  rates: RewardRate[];
  minSize: number;
  maxSpread: number;
}

export interface RewardRate {
  assetAddress: string;
  rewardsDaily: number;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  image: string;
  icon: string;
  category: string;
  tags: string[];
  markets: Market[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  marketCount: number;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  marketCount: number;
}

export interface GetMarketsParams {
  status?: string;
  limit?: number;
  offset?: number;
  order?: string;
  ascending?: boolean;
  tag?: string;
  category?: string;
  query?: string;
  active?: boolean;
  closed?: boolean;
  liquidity_min?: number;
  volume_min?: number;
  start_date_min?: string;
  end_date_max?: string;
}

export interface GetEventsParams {
  status?: string;
  limit?: number;
  offset?: number;
  slug?: string;
  tag?: string;
}

// ============ Client ============

export class GammaClient extends BaseClient {
  constructor(
    config: ClientConfig,
    cache: Cache,
    rateLimiter: RateLimiter,
    logger: Logger
  ) {
    super(config, undefined, cache, rateLimiter, logger, "gamma");
  }

  // ========== Markets ==========

  /**
   * Get markets with filters
   */
  async getMarkets(params: GetMarketsParams = {}): Promise<Market[]> {
    const response = await this.request<Market[]>({
      path: "/markets",
      params: {
        limit: params.limit || 100,
        offset: params.offset,
        order: params.order,
        ascending: params.ascending,
        status: params.status,
        tag: params.tag,
        category: params.category,
        q: params.query,
        active: params.active,
        closed: params.closed,
        liquidity_min: params.liquidity_min,
        volume_min: params.volume_min,
        start_date_min: params.start_date_min,
        end_date_max: params.end_date_max,
      },
      cacheTtl: 30000, // 30 seconds for market list
    });

    return this.formatMarkets(response);
  }

  /**
   * Get a specific market by ID
   */
  async getMarket(marketId: string): Promise<Market> {
    const response = await this.request<Market>({
      path: `/markets/${marketId}`,
      cacheTtl: 60000, // 1 minute for single market
    });

    return this.formatMarket(response);
  }

  /**
   * Search markets by query
   */
  async searchMarkets(
    query: string,
    limit = 20,
    filters?: Record<string, unknown>
  ): Promise<Market[]> {
    return this.getMarkets({
      query,
      limit,
      ...filters,
    });
  }

  // ========== Events ==========

  /**
   * Get events with filters
   */
  async getEvents(params: GetEventsParams = {}): Promise<Event[]> {
    const response = await this.request<Event[]>({
      path: "/events",
      params: {
        limit: params.limit || 100,
        offset: params.offset,
        status: params.status,
        slug: params.slug,
        tag: params.tag,
      },
      cacheTtl: 60000, // 1 minute for events
    });

    return response;
  }

  /**
   * Get a specific event by ID
   */
  async getEvent(eventId: string): Promise<Event> {
    return this.request<Event>({
      path: `/events/${eventId}`,
      cacheTtl: 60000,
    });
  }

  // ========== Categories & Tags ==========

  /**
   * Get all categories
   */
  async getCategories(): Promise<Category[]> {
    return this.request<Category[]>({
      path: "/categories",
      cacheTtl: 300000, // 5 minutes for categories
    });
  }

  /**
   * Get all tags
   */
  async getTags(): Promise<Tag[]> {
    return this.request<Tag[]>({
      path: "/tags",
      cacheTtl: 300000, // 5 minutes for tags
    });
  }

  // ========== Helpers ==========

  /**
   * Format market response with computed fields
   */
  private formatMarket(market: Market): Market {
    return {
      ...market,
      // Ensure numeric fields
      volumeNum: parseFloat(market.volume) || 0,
      liquidityNum: parseFloat(market.liquidity) || 0,
    };
  }

  /**
   * Format multiple markets
   */
  private formatMarkets(markets: Market[]): Market[] {
    return markets.map(m => this.formatMarket(m));
  }

  /**
   * Health check override for Gamma API
   */
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.request({ 
        path: "/markets", 
        params: { limit: 1 },
        cache: false, 
        retries: 0 
      });
      return { status: "healthy", latency: Date.now() - start };
    } catch {
      return { status: "unhealthy", latency: Date.now() - start };
    }
  }
}
