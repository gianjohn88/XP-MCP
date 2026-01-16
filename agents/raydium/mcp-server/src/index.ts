#!/usr/bin/env node
/**
 * Raydium MCP Server
 * 
 * Solana's leading AMM and liquidity protocol.
 * Reference: https://docs.raydium.io/raydium/for-developers/api
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { RaydiumClient, SwapQuoteResponse } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, COMMON_TOKENS, POOL_TYPES } from "./resources/index.js";

// ============ Configuration ============

const useDevnet = process.env.RAYDIUM_USE_DEVNET === 'true';

if (useDevnet) {
  console.error("Using Raydium Devnet API");
}

// ============ Initialize Client ============

const client = new RaydiumClient(useDevnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "raydium-mcp",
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
    // ========== Trade/Swap ==========
    case "raydium_swap_quote_in":
      return client.swapQuoteIn({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        slippageBps: args.slippageBps as number,
        txVersion: (args.txVersion as 'V0' | 'LEGACY') || 'V0',
      });

    case "raydium_swap_quote_out":
      return client.swapQuoteOut({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        slippageBps: args.slippageBps as number,
        txVersion: (args.txVersion as 'V0' | 'LEGACY') || 'V0',
      });

    case "raydium_swap_transaction":
      return client.swapTransaction({
        swapResponse: args.swapResponse as SwapQuoteResponse,
        wallet: args.wallet as string,
        computeUnitPriceMicroLamports: args.computeUnitPriceMicroLamports as string,
        txVersion: (args.txVersion as 'V0' | 'LEGACY') || 'V0',
        wrapSol: args.wrapSol as boolean ?? true,
        unwrapSol: args.unwrapSol as boolean ?? true,
      });

    case "raydium_get_priority_fee":
      return client.getPriorityFee();

    // ========== Pools ==========
    case "raydium_get_pools":
      return client.getPools({
        poolType: args.poolType as 'all' | 'standard' | 'concentrated' | 'cpmm',
        poolSortField: args.poolSortField as string,
        sortType: args.sortType as 'asc' | 'desc',
        pageSize: args.pageSize as number,
        page: args.page as number,
      });

    case "raydium_get_pool_by_id":
      return client.getPoolById(args.poolId as string);

    case "raydium_get_pool_by_mints":
      return client.getPoolByMints({
        mint1: args.mint1 as string,
        mint2: args.mint2 as string,
        poolType: args.poolType as 'all' | 'standard' | 'concentrated' | 'cpmm',
      });

    case "raydium_get_clmm_pools":
      return client.getCLMMPools({
        poolSortField: args.poolSortField as string,
        sortType: args.sortType as 'asc' | 'desc',
        pageSize: args.pageSize as number,
        page: args.page as number,
      });

    case "raydium_get_amm_pools":
      return client.getAMMPools({
        poolSortField: args.poolSortField as string,
        sortType: args.sortType as 'asc' | 'desc',
        pageSize: args.pageSize as number,
        page: args.page as number,
      });

    case "raydium_get_cpmm_pools":
      return client.getCPMMPools({
        poolSortField: args.poolSortField as string,
        sortType: args.sortType as 'asc' | 'desc',
        pageSize: args.pageSize as number,
        page: args.page as number,
      });

    // ========== Tokens ==========
    case "raydium_get_token_list":
      return client.getTokenList();

    case "raydium_get_token_info":
      return client.getTokenInfo(args.mints as string[]);

    case "raydium_get_token_price":
      return client.getTokenPrice(args.mints as string[]);

    // ========== Utility ==========
    case "raydium_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "raydium://info":
      return {
        name: "Raydium API",
        version: "v3",
        description: "Solana's leading AMM and liquidity protocol",
        features: [
          "Trade API - Swap tokens with optimal routing",
          "Pool APIs - AMM, CLMM, CPMM pool data",
          "Token APIs - Token metadata and prices",
        ],
        endpoints: {
          mainnet: "https://api-v3.raydium.io",
          devnet: "https://api-v3-devnet.raydium.io",
          trade: "https://transaction-v1.raydium.io",
        },
        documentation: "https://docs.raydium.io/raydium/for-developers/api",
      };

    case "raydium://pool-types":
      return POOL_TYPES;

    case "raydium://common-tokens":
      return {
        description: "Commonly traded tokens on Raydium",
        tokens: COMMON_TOKENS,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Raydium MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
