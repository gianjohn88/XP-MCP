#!/usr/bin/env node
/**
 * Jupiter Swap MCP Server
 * 
 * Solana's leading DEX aggregator - swap any token with best rates.
 * Reference: https://hub.jup.ag/docs
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { JupiterClient, QuoteResponse } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, COMMON_TOKENS, SUPPORTED_DEXES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.JUPITER_API_KEY;

if (!apiKey) {
  console.error("Warning: JUPITER_API_KEY not set. Using free tier (lite-api.jup.ag).");
  console.error("For production, get an API key at https://portal.jup.ag");
}

// ============ Initialize Client ============

const client = new JupiterClient(apiKey);

// ============ MCP Server ============

const server = new Server(
  {
    name: "jupiter-mcp",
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
    // ========== Quote & Swap ==========
    case "jupiter_get_quote":
      return client.getQuote({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        slippageBps: args.slippageBps as number,
        swapMode: args.swapMode as 'ExactIn' | 'ExactOut',
        onlyDirectRoutes: args.onlyDirectRoutes as boolean,
        dexes: args.dexes as string[],
        excludeDexes: args.excludeDexes as string[],
        maxAccounts: args.maxAccounts as number,
      });

    case "jupiter_get_swap_transaction":
      return client.getSwapTransaction({
        quoteResponse: args.quoteResponse as QuoteResponse,
        userPublicKey: args.userPublicKey as string,
        wrapAndUnwrapSol: args.wrapAndUnwrapSol as boolean ?? true,
        computeUnitPriceMicroLamports: args.computeUnitPriceMicroLamports as number | 'auto',
        dynamicComputeUnitLimit: args.dynamicComputeUnitLimit as boolean ?? true,
        dynamicSlippage: args.dynamicSlippage as { minBps: number; maxBps: number },
      });

    case "jupiter_get_swap_instructions":
      return client.getSwapInstructions({
        quoteResponse: args.quoteResponse as QuoteResponse,
        userPublicKey: args.userPublicKey as string,
        wrapAndUnwrapSol: args.wrapAndUnwrapSol as boolean ?? true,
      });

    // ========== Price API ==========
    case "jupiter_get_price":
      return client.getPrice(args.mint as string);

    case "jupiter_get_prices":
      return client.getPrices(args.mints as string[]);

    // ========== Token API ==========
    case "jupiter_get_token_list":
      return client.getTokenList(args.mode as 'strict' | 'all');

    case "jupiter_get_token":
      return client.getToken(args.mint as string);

    case "jupiter_search_tokens":
      return client.searchTokens(args.query as string);

    case "jupiter_get_tradable_mints":
      return client.getTradableMints();

    // ========== Route Map ==========
    case "jupiter_get_indexed_route_map":
      return client.getIndexedRouteMap();

    // ========== Utility ==========
    case "jupiter_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "jupiter://info":
      return {
        name: "Jupiter Swap API",
        version: "v1",
        description: "Solana's leading DEX aggregator - best rates across all DEXes",
        features: [
          "Quote API - Get best swap routes",
          "Swap API - Execute swaps",
          "Price API - Real-time token prices",
          "Token API - Verified token list",
        ],
        endpoints: {
          free: "https://lite-api.jup.ag",
          paid: "https://api.jup.ag",
        },
        documentation: "https://hub.jup.ag/docs",
        portal: "https://portal.jup.ag",
      };

    case "jupiter://common-tokens":
      return {
        description: "Commonly traded tokens on Solana",
        tokens: COMMON_TOKENS,
      };

    case "jupiter://dexes":
      return {
        description: "DEXes aggregated by Jupiter",
        dexes: SUPPORTED_DEXES,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Jupiter MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
