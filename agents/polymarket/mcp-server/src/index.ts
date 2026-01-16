#!/usr/bin/env node
/**
 * Polymarket MCP Server - Production Grade
 * 
 * Complete API coverage for Polymarket's prediction market platform.
 * Designed for thousands of concurrent users with:
 * - Rate limiting & request queuing
 * - Response caching
 * - Connection pooling
 * - Comprehensive error handling
 * - All API endpoints (Gamma, CLOB, Data, WebSocket)
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { 
  GammaClient, 
  ClobClient, 
  DataClient,
  Cache,
  RateLimiter,
  Logger,
  PolymarketError,
} from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

// ============ Configuration ============

const config = {
  gamma: {
    baseUrl: process.env.POLYMARKET_GAMMA_URL || "https://gamma-api.polymarket.com",
    timeout: 30000,
  },
  clob: {
    baseUrl: process.env.POLYMARKET_CLOB_URL || "https://clob.polymarket.com",
    wsUrl: process.env.POLYMARKET_WS_URL || "wss://ws-subscriptions-clob.polymarket.com/ws",
    timeout: 30000,
  },
  data: {
    baseUrl: process.env.POLYMARKET_DATA_URL || "https://data-api.polymarket.com",
    timeout: 30000,
  },
  cache: {
    ttl: parseInt(process.env.CACHE_TTL || "60000"), // 1 minute default
    maxSize: parseInt(process.env.CACHE_MAX_SIZE || "1000"),
  },
  rateLimit: {
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX || "100"),
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || "60000"),
  },
  auth: {
    apiKey: process.env.POLYMARKET_API_KEY,
    apiSecret: process.env.POLYMARKET_API_SECRET,
    passphrase: process.env.POLYMARKET_PASSPHRASE,
  },
};

// ============ Initialize Services ============

const logger = new Logger("polymarket-mcp");
const cache = new Cache(config.cache);
const rateLimiter = new RateLimiter(config.rateLimit);

const gammaClient = new GammaClient(config.gamma, cache, rateLimiter, logger);
const clobClient = new ClobClient(config.clob, config.auth, cache, rateLimiter, logger);
const dataClient = new DataClient(config.data, config.auth, cache, rateLimiter, logger);

// ============ MCP Server ============

const server = new Server(
  {
    name: "polymarket-mcp",
    version: "2.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// ============ Tool Handlers ============

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const startTime = Date.now();

  try {
    logger.info(`Tool call: ${name}`, { args });

    // Route to appropriate handler
    const result = await routeToolCall(name, args || {});
    
    logger.info(`Tool completed: ${name}`, { 
      duration: Date.now() - startTime,
      success: true 
    });

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const code = error instanceof PolymarketError ? error.code : "UNKNOWN";
    
    logger.error(`Tool failed: ${name}`, { 
      error: message, 
      code,
      duration: Date.now() - startTime 
    });

    return {
      content: [{ 
        type: "text", 
        text: JSON.stringify({ 
          error: message, 
          code,
          tool: name,
          timestamp: new Date().toISOString(),
        }, null, 2) 
      }],
      isError: true,
    };
  }
});

// ============ Resource Handlers ============

server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return { resources: RESOURCES };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;
  
  // Handle resource requests
  const content = await handleResourceRequest(uri);
  
  return {
    contents: [{
      uri,
      mimeType: "application/json",
      text: JSON.stringify(content, null, 2),
    }],
  };
});

// ============ Tool Router ============

async function routeToolCall(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    // ========== GAMMA API (Market Discovery) ==========
    
    case "polymarket_get_markets":
      return gammaClient.getMarkets({
        status: args.status as string,
        limit: args.limit as number,
        offset: args.offset as number,
        order: args.order as string,
        ascending: args.ascending as boolean,
        tag: args.tag as string,
        category: args.category as string,
        query: args.query as string,
        active: args.active as boolean,
        closed: args.closed as boolean,
        liquidity_min: args.liquidity_min as number,
        volume_min: args.volume_min as number,
        start_date_min: args.start_date_min as string,
        end_date_max: args.end_date_max as string,
      });

    case "polymarket_get_market":
      return gammaClient.getMarket(args.market_id as string);

    case "polymarket_search_markets":
      return gammaClient.searchMarkets(
        args.query as string,
        args.limit as number,
        args.filters as Record<string, unknown>
      );

    case "polymarket_get_events":
      return gammaClient.getEvents({
        status: args.status as string,
        limit: args.limit as number,
        offset: args.offset as number,
        slug: args.slug as string,
        tag: args.tag as string,
      });

    case "polymarket_get_event":
      return gammaClient.getEvent(args.event_id as string);

    case "polymarket_get_categories":
      return gammaClient.getCategories();

    case "polymarket_get_tags":
      return gammaClient.getTags();

    // ========== CLOB API (Trading) ==========

    case "polymarket_get_orderbook":
      return clobClient.getOrderbook(args.token_id as string);

    case "polymarket_get_orderbooks":
      return clobClient.getOrderbooks(args.token_ids as string[]);

    case "polymarket_get_price":
      return clobClient.getPrice(
        args.token_id as string,
        args.side as "BUY" | "SELL",
        args.size as number
      );

    case "polymarket_get_prices":
      return clobClient.getPrices(args.token_ids as string[]);

    case "polymarket_get_midpoint":
      return clobClient.getMidpoint(args.token_id as string);

    case "polymarket_get_midpoints":
      return clobClient.getMidpoints(args.token_ids as string[]);

    case "polymarket_get_spread":
      return clobClient.getSpread(args.token_id as string);

    case "polymarket_get_spreads":
      return clobClient.getSpreads(args.token_ids as string[]);

    case "polymarket_get_last_trade":
      return clobClient.getLastTrade(args.token_id as string);

    case "polymarket_get_last_trades":
      return clobClient.getLastTrades(args.token_ids as string[]);

    case "polymarket_get_tick_size":
      return clobClient.getTickSize(args.token_id as string);

    case "polymarket_get_neg_risk":
      return clobClient.getNegRisk(args.token_id as string);

    // ========== CLOB API (Authenticated Trading) ==========

    case "polymarket_create_order":
      return clobClient.createOrder({
        token_id: args.token_id as string,
        side: args.side as "BUY" | "SELL",
        size: args.size as number,
        price: args.price as number,
        type: args.type as "LIMIT" | "MARKET",
        time_in_force: args.time_in_force as string,
        expiration: args.expiration as number,
      });

    case "polymarket_post_order":
      return clobClient.postOrder(args.order as any);

    case "polymarket_cancel_order":
      return clobClient.cancelOrder(args.order_id as string);

    case "polymarket_cancel_orders":
      return clobClient.cancelOrders(args.order_ids as string[]);

    case "polymarket_cancel_all":
      return clobClient.cancelAll(args.market_id as string);

    case "polymarket_get_order":
      return clobClient.getOrder(args.order_id as string);

    case "polymarket_get_orders":
      return clobClient.getOrders({
        market: args.market as string,
        status: args.status as string,
        limit: args.limit as number,
        offset: args.offset as number,
      });

    case "polymarket_get_trades":
      return clobClient.getTrades({
        market: args.market as string,
        limit: args.limit as number,
        offset: args.offset as number,
        before: args.before as string,
        after: args.after as string,
      });

    // ========== DATA API (Positions & History) ==========

    case "polymarket_get_positions":
      return dataClient.getPositions(args.address as string, {
        market: args.market as string,
        limit: args.limit as number,
        offset: args.offset as number,
      });

    case "polymarket_get_position":
      return dataClient.getPosition(
        args.address as string,
        args.token_id as string
      );

    case "polymarket_get_balance":
      return dataClient.getBalance(args.address as string);

    case "polymarket_get_allowances":
      return dataClient.getAllowances(args.address as string);

    case "polymarket_get_trade_history":
      return dataClient.getTradeHistory(args.address as string, {
        market: args.market as string,
        limit: args.limit as number,
        offset: args.offset as number,
        start_ts: args.start_ts as number,
        end_ts: args.end_ts as number,
      });

    case "polymarket_get_profit_loss":
      return dataClient.getProfitLoss(args.address as string, {
        market: args.market as string,
        start_ts: args.start_ts as number,
        end_ts: args.end_ts as number,
      });

    case "polymarket_get_activity":
      return dataClient.getActivity(args.address as string, {
        limit: args.limit as number,
        offset: args.offset as number,
        type: args.type as string,
      });

    // ========== MARKET DATA (Historical) ==========

    case "polymarket_get_price_history":
      return dataClient.getPriceHistory(args.token_id as string, {
        interval: args.interval as string,
        start_ts: args.start_ts as number,
        end_ts: args.end_ts as number,
        limit: args.limit as number,
      });

    case "polymarket_get_volume_history":
      return dataClient.getVolumeHistory(args.market_id as string, {
        interval: args.interval as string,
        start_ts: args.start_ts as number,
        end_ts: args.end_ts as number,
      });

    case "polymarket_get_liquidity_history":
      return dataClient.getLiquidityHistory(args.market_id as string, {
        interval: args.interval as string,
        start_ts: args.start_ts as number,
        end_ts: args.end_ts as number,
      });

    // ========== SAMPLING & FEATURED ==========

    case "polymarket_get_sampling_markets":
      return clobClient.getSamplingMarkets();

    case "polymarket_get_sampling_simplified_markets":
      return clobClient.getSamplingSimplifiedMarkets();

    // ========== UTILITY ==========

    case "polymarket_get_server_time":
      return clobClient.getServerTime();

    case "polymarket_health_check":
      return {
        gamma: await gammaClient.healthCheck(),
        clob: await clobClient.healthCheck(),
        data: await dataClient.healthCheck(),
        timestamp: new Date().toISOString(),
      };

    default:
      throw new PolymarketError(`Unknown tool: ${name}`, "UNKNOWN_TOOL");
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  const [, type, id] = uri.match(/^polymarket:\/\/(\w+)(?:\/(.+))?$/) || [];

  switch (type) {
    case "markets":
      if (id) return gammaClient.getMarket(id);
      return gammaClient.getMarkets({ limit: 100, status: "open" });

    case "events":
      if (id) return gammaClient.getEvent(id);
      return gammaClient.getEvents({ limit: 100 });

    case "orderbook":
      if (!id) throw new PolymarketError("Token ID required", "MISSING_PARAM");
      return clobClient.getOrderbook(id);

    case "categories":
      return gammaClient.getCategories();

    case "tags":
      return gammaClient.getTags();

    case "docs":
      return getDocumentation(id);

    default:
      throw new PolymarketError(`Unknown resource type: ${type}`, "UNKNOWN_RESOURCE");
  }
}

function getDocumentation(section?: string): Record<string, unknown> {
  const docs: Record<string, unknown> = {
    overview: {
      title: "Polymarket API Overview",
      apis: ["Gamma API", "CLOB API", "Data API", "WebSocket"],
      baseUrls: {
        gamma: "https://gamma-api.polymarket.com",
        clob: "https://clob.polymarket.com",
        data: "https://data-api.polymarket.com",
        ws: "wss://ws-subscriptions-clob.polymarket.com/ws",
      },
    },
    authentication: {
      title: "Authentication",
      methods: ["API Key + Secret", "HMAC Signature"],
      headers: [
        "POLY-ADDRESS",
        "POLY-SIGNATURE", 
        "POLY-TIMESTAMP",
        "POLY-NONCE",
        "POLY-API-KEY",
        "POLY-PASSPHRASE",
      ],
    },
    rateLimits: {
      title: "Rate Limits",
      public: "100 requests/minute",
      authenticated: "300 requests/minute",
      websocket: "1 connection per API key",
    },
  };

  return section ? docs[section] || docs : docs;
}

// ============ Start Server ============

async function main() {
  logger.info("Starting Polymarket MCP Server v2.0.0");
  
  const transport = new StdioServerTransport();
  await server.connect(transport);
  
  logger.info("Polymarket MCP Server running on stdio", {
    tools: TOOLS.length,
    resources: RESOURCES.length,
  });
}

main().catch((error) => {
  logger.error("Failed to start server", { error: error.message });
  process.exit(1);
});
