#!/usr/bin/env node
/**
 * Moonshot/Moonit MCP Server
 * 
 * Bonding curve token launchpad on Solana.
 * Reference: https://github.com/gomoonit/moonit-sdk
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { MoonshotClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, CURVE_TYPES } from "./resources/index.js";

// ============ Configuration ============

const rpcUrl = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
const environment = (process.env.MOONSHOT_ENVIRONMENT || 'mainnet') as 'mainnet' | 'devnet';

// ============ Initialize Client ============

const client = new MoonshotClient({ rpcUrl, environment });

// ============ MCP Server ============

const server = new Server(
  {
    name: "moonshot-mcp",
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
    // ========== Token Info ==========
    case "moonshot_get_token":
      return client.getToken(args.mint as string);

    case "moonshot_get_price":
      return client.getPrice(args.mint as string);

    case "moonshot_get_curve_position":
      return client.getCurvePosition(args.mint as string);

    // ========== Trading ==========
    case "moonshot_get_quote":
      return client.getQuote({
        tokenMint: args.tokenMint as string,
        amount: args.amount as string,
        side: args.side as 'buy' | 'sell',
        fixedSide: args.fixedSide as 'in' | 'out',
      });

    case "moonshot_buy":
      return client.buy({
        tokenMint: args.tokenMint as string,
        amount: args.amount as string,
        fixedSide: args.fixedSide as 'in' | 'out',
        slippageBps: args.slippageBps as number,
      });

    case "moonshot_sell":
      return client.sell({
        tokenMint: args.tokenMint as string,
        amount: args.amount as string,
        fixedSide: args.fixedSide as 'in' | 'out',
        slippageBps: args.slippageBps as number,
      });

    // ========== Minting ==========
    case "moonshot_prepare_mint":
      return client.prepareMint({
        name: args.name as string,
        symbol: args.symbol as string,
        description: args.description as string,
        imageUri: args.imageUri as string,
        curveType: args.curveType as 'standard' | 'flat',
        initialBuy: args.initialBuy as string,
        graduationDex: args.graduationDex as 'raydium' | 'meteora',
      });

    case "moonshot_submit_mint":
      return client.submitMint(args.transaction as string);

    // ========== Utility ==========
    case "moonshot_calculate_collateral":
      return client.calculateCollateral({
        tokenMint: args.tokenMint as string,
        tokenAmount: args.tokenAmount as string,
      });

    case "moonshot_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "moonshot://info":
      return {
        name: "Moonshot/Moonit API",
        version: "v1",
        description: "Bonding curve token launchpad on Solana",
        features: [
          "Bonding curve trading",
          "Token minting",
          "Curve pricing",
          "Graduation to DEXes",
        ],
        sdk: "@moonit/sdk",
        documentation: "https://docs.moon.it",
      };

    case "moonshot://curve-types":
      return CURVE_TYPES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Moonshot MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
