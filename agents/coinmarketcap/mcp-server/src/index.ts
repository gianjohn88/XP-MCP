#!/usr/bin/env node
/**
 * CoinMarketCap MCP Server
 * 
 * Cryptocurrency data and analytics.
 * Reference: https://coinmarketcap.com/api/documentation/v1/
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { CoinMarketCapClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, PLANS } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.CMC_API_KEY;
const sandbox = process.env.CMC_SANDBOX === 'true';

if (!apiKey) {
  console.error("Warning: CMC_API_KEY not set. API calls will fail.");
}

// ============ Initialize Client ============

const client = new CoinMarketCapClient(apiKey, sandbox);

// ============ MCP Server ============

const server = new Server(
  {
    name: "coinmarketcap-mcp",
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
    // ========== Cryptocurrency ==========
    case "cmc_get_map":
      return client.getMap(args as Parameters<typeof client.getMap>[0]);

    case "cmc_get_metadata":
      return client.getMetadata(args as Parameters<typeof client.getMetadata>[0]);

    case "cmc_get_listings":
      return client.getListings(args as Parameters<typeof client.getListings>[0]);

    case "cmc_get_quotes":
      return client.getQuotes(args as Parameters<typeof client.getQuotes>[0]);

    case "cmc_get_market_pairs":
      return client.getMarketPairs(args as Parameters<typeof client.getMarketPairs>[0]);

    case "cmc_get_ohlcv_latest":
      return client.getOHLCVLatest(args as Parameters<typeof client.getOHLCVLatest>[0]);

    case "cmc_get_ohlcv_historical":
      return client.getOHLCVHistorical(args as Parameters<typeof client.getOHLCVHistorical>[0]);

    case "cmc_get_categories":
      return client.getCategories(args as Parameters<typeof client.getCategories>[0]);

    case "cmc_get_category":
      return client.getCategory(args as Parameters<typeof client.getCategory>[0]);

    case "cmc_get_trending":
      return client.getTrending(args as Parameters<typeof client.getTrending>[0]);

    // ========== Exchange ==========
    case "cmc_get_exchange_map":
      return client.getExchangeMap(args as Parameters<typeof client.getExchangeMap>[0]);

    case "cmc_get_exchange_metadata":
      return client.getExchangeMetadata(args as Parameters<typeof client.getExchangeMetadata>[0]);

    case "cmc_get_exchange_listings":
      return client.getExchangeListings(args as Parameters<typeof client.getExchangeListings>[0]);

    // ========== Global Metrics ==========
    case "cmc_get_global_metrics":
      return client.getGlobalMetrics(args as Parameters<typeof client.getGlobalMetrics>[0]);

    // ========== Tools ==========
    case "cmc_price_conversion":
      return client.priceConversion(args as Parameters<typeof client.priceConversion>[0]);

    case "cmc_get_fiat_map":
      return client.getFiatMap(args as Parameters<typeof client.getFiatMap>[0]);

    // ========== Utility ==========
    case "cmc_get_key_info":
      return client.getKeyInfo();

    case "cmc_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "cmc://info":
      return {
        name: "CoinMarketCap API",
        description: "World's most-referenced cryptocurrency data platform",
        features: [
          "Cryptocurrency prices and market data",
          "Exchange data",
          "Global market metrics",
          "Historical data",
          "Metadata (logos, descriptions)",
        ],
        endpoints: {
          production: "https://pro-api.coinmarketcap.com",
          sandbox: "https://sandbox-api.coinmarketcap.com",
        },
        documentation: "https://coinmarketcap.com/api/documentation/v1/",
      };

    case "cmc://plans":
      return PLANS;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("CoinMarketCap MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
