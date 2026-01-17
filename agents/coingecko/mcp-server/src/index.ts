#!/usr/bin/env node
/**
 * CoinGecko MCP Server
 * 
 * Cryptocurrency data and analytics.
 * Reference: https://docs.coingecko.com/
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { CoinGeckoClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, RATE_LIMITS } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.COINGECKO_API_KEY;
const pro = process.env.COINGECKO_PRO === 'true';

// CoinGecko works without API key (public API)
if (!apiKey) {
  console.error("Note: COINGECKO_API_KEY not set. Using public API with lower rate limits.");
}

// ============ Initialize Client ============

const client = new CoinGeckoClient(apiKey, pro);

// ============ MCP Server ============

const server = new Server(
  {
    name: "coingecko-mcp",
    version: "1.0.0",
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

  try {
    const result = await routeToolCall(name, args || {});

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: message,
              tool: name,
              timestamp: new Date().toISOString(),
            },
            null,
            2
          ),
        },
      ],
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

  const content = await handleResourceRequest(uri);

  return {
    contents: [
      {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(content, null, 2),
      },
    ],
  };
});

// ============ Tool Router ============

async function routeToolCall(
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    // ========== Simple ==========
    case "coingecko_get_price":
      return client.getPrice(args as Parameters<typeof client.getPrice>[0]);

    case "coingecko_get_token_price":
      return client.getTokenPrice(args as Parameters<typeof client.getTokenPrice>[0]);

    case "coingecko_get_supported_vs_currencies":
      return client.getSupportedVsCurrencies();

    // ========== Coins ==========
    case "coingecko_get_coins_list":
      return client.getCoinsList(args as Parameters<typeof client.getCoinsList>[0]);

    case "coingecko_get_coins_markets":
      return client.getCoinsMarkets(args as Parameters<typeof client.getCoinsMarkets>[0]);

    case "coingecko_get_coin":
      return client.getCoin(args as Parameters<typeof client.getCoin>[0]);

    case "coingecko_get_coin_tickers":
      return client.getCoinTickers(args as Parameters<typeof client.getCoinTickers>[0]);

    case "coingecko_get_coin_history":
      return client.getCoinHistory(args as Parameters<typeof client.getCoinHistory>[0]);

    case "coingecko_get_coin_market_chart":
      return client.getCoinMarketChart(args as Parameters<typeof client.getCoinMarketChart>[0]);

    case "coingecko_get_coin_ohlc":
      return client.getCoinOHLC(args as Parameters<typeof client.getCoinOHLC>[0]);

    // ========== Categories ==========
    case "coingecko_get_categories_list":
      return client.getCategoriesList();

    case "coingecko_get_categories":
      return client.getCategories(args as Parameters<typeof client.getCategories>[0]);

    // ========== Exchanges ==========
    case "coingecko_get_exchanges":
      return client.getExchanges(args as Parameters<typeof client.getExchanges>[0]);

    case "coingecko_get_exchange":
      return client.getExchange(args.id as string);

    case "coingecko_get_exchange_tickers":
      return client.getExchangeTickers(args as Parameters<typeof client.getExchangeTickers>[0]);

    // ========== Trending ==========
    case "coingecko_get_trending":
      return client.getTrending();

    // ========== Global ==========
    case "coingecko_get_global":
      return client.getGlobal();

    case "coingecko_get_global_defi":
      return client.getGlobalDefi();

    // ========== Utility ==========
    case "coingecko_ping":
      return client.ping();

    case "coingecko_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "coingecko://info":
      return {
        name: "CoinGecko API",
        description: "Comprehensive cryptocurrency data platform",
        features: [
          "Cryptocurrency prices and market data",
          "Exchange data",
          "Historical data",
          "Trending coins",
          "Global market metrics",
          "Free tier available",
        ],
        endpoints: {
          public: "https://api.coingecko.com/api/v3",
          pro: "https://pro-api.coingecko.com/api/v3",
        },
        documentation: "https://docs.coingecko.com/",
      };

    case "coingecko://rate-limits":
      return RATE_LIMITS;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("CoinGecko MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
