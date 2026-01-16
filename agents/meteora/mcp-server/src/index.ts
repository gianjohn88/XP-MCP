#!/usr/bin/env node
/**
 * Meteora DLMM MCP Server
 * 
 * Dynamic Liquidity Market Maker on Solana.
 * Reference: https://docs.meteora.ag/api-reference/dlmm/overview
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { MeteoraClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, LIQUIDITY_SHAPES } from "./resources/index.js";

// ============ Initialize Client ============

const client = new MeteoraClient();

// ============ MCP Server ============

const server = new Server(
  {
    name: "meteora-mcp",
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
    // ========== Protocol ==========
    case "meteora_get_protocol_metrics":
      return client.getProtocolMetrics();

    // ========== Pairs ==========
    case "meteora_get_all_pairs":
      return client.getAllPairs();

    case "meteora_get_pairs_by_group":
      return client.getPairsByGroups();

    case "meteora_get_pair":
      return client.getPair(args.pairAddress as string);

    // ========== Analytics ==========
    case "meteora_get_pair_fee_history":
      return client.getPairFeeHistory(
        args.pairAddress as string,
        args.days as number
      );

    case "meteora_get_pair_volume":
      return client.getPairVolume(
        args.pairAddress as string,
        args.days as number
      );

    case "meteora_get_pair_tvl":
      return client.getPairTVL(
        args.pairAddress as string,
        args.days as number
      );

    case "meteora_get_swap_history":
      return client.getSwapHistory(
        args.pairAddress as string,
        args.limit as number
      );

    // ========== Positions ==========
    case "meteora_get_position":
      return client.getPosition(args.positionAddress as string);

    case "meteora_get_position_fees":
      return client.getPositionFees(args.positionAddress as string);

    case "meteora_get_position_rewards":
      return client.getPositionRewards(args.positionAddress as string);

    // ========== Wallet ==========
    case "meteora_get_wallet_earnings":
      return client.getWalletEarnings(
        args.walletAddress as string,
        args.pairAddress as string
      );

    // ========== Utility ==========
    case "meteora_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "meteora://info":
      return {
        name: "Meteora DLMM API",
        version: "v1",
        description: "Dynamic Liquidity Market Maker on Solana",
        features: [
          "Concentrated liquidity in discrete bins",
          "Dynamic fees based on volatility",
          "Multiple liquidity shapes",
          "Pool analytics and tracking",
        ],
        baseUrl: "https://dlmm-api.meteora.ag",
        programId: "LBUZKhRxPF3XUpBCjp4ZyTKgLccjZhTSDM9YuVaPwxo",
        documentation: "https://docs.meteora.ag/api-reference/dlmm/overview",
      };

    case "meteora://liquidity-shapes":
      return LIQUIDITY_SHAPES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Meteora MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
