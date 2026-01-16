#!/usr/bin/env node
/**
 * Vanish MCP Server
 * 
 * Privacy/stealth trading on Solana.
 * Reference: https://core.vanish.trade/start/introduction
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { VanishClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, TRADING_FLOWS } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.VANISH_API_KEY;
const useDevnet = process.env.VANISH_USE_DEVNET === 'true';

if (!apiKey) {
  console.error("Error: VANISH_API_KEY environment variable is required.");
  console.error("Get an API key from https://vanish.trade");
  process.exit(1);
}

// ============ Initialize Client ============

const client = new VanishClient(apiKey, useDevnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "vanish-mcp",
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
    // ========== Deposits ==========
    case "vanish_get_deposit_address":
      return client.getDepositAddress(args.tokenAddress as string);

    case "vanish_commit_deposit":
      return client.commitDeposit({
        user: args.user as string,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    // ========== Trading ==========
    case "vanish_get_one_time_wallet":
      return client.getOneTimeWallet();

    case "vanish_create_trade":
      return client.createTrade({
        user: args.user as string,
        sourceToken: args.sourceToken as string,
        targetToken: args.targetToken as string,
        amount: args.amount as string,
        swapTransaction: args.swapTransaction as string,
        oneTimeWallet: args.oneTimeWallet as string,
        preferNonJito: args.preferNonJito as boolean,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    case "vanish_commit_trade":
      return client.commitTrade({
        user: args.user as string,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    // ========== Withdrawals ==========
    case "vanish_create_withdrawal":
      return client.createWithdrawal({
        user: args.user as string,
        tokenAddress: args.tokenAddress as string,
        amount: args.amount as string,
        destinationAddress: args.destinationAddress as string,
        extraSol: args.extraSol as string,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    case "vanish_commit_withdrawal":
      return client.commitWithdrawal({
        user: args.user as string,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    // ========== Account ==========
    case "vanish_get_balances":
      return client.getBalances();

    case "vanish_get_positions":
      return client.getTopPositions({
        user: args.user as string,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    case "vanish_get_trade_history":
      return client.getTradeHistory({
        user: args.user as string,
        page: args.page as number,
        limit: args.limit as number,
        timestamp: args.timestamp as number,
        signature: args.signature as string,
      });

    // ========== Utility ==========
    case "vanish_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "vanish://info":
      return {
        name: "Vanish API",
        version: "v1",
        description: "Privacy/stealth trading on Solana",
        features: [
          "Shielded execution",
          "One-time wallets",
          "Jito MEV protection",
          "Stealth liquidity",
        ],
        endpoints: {
          production: "https://core-api.vanish.trade",
          development: "https://core-api-dev.vanish.trade",
        },
        documentation: "https://core.vanish.trade/start/introduction",
      };

    case "vanish://flows":
      return TRADING_FLOWS;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Vanish MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
