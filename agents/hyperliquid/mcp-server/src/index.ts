#!/usr/bin/env node
/**
 * Hyperliquid MCP Server
 * 
 * Decentralized perpetual exchange API.
 * Reference: https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { HyperliquidClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, ORDER_TYPES, MARGIN_MODES } from "./resources/index.js";

// ============ Configuration ============

const walletAddress = process.env.HYPERLIQUID_WALLET_ADDRESS;
const privateKey = process.env.HYPERLIQUID_PRIVATE_KEY;
const testnet = process.env.HYPERLIQUID_TESTNET === 'true';

if (!walletAddress) {
  console.error("Warning: HYPERLIQUID_WALLET_ADDRESS not set.");
  console.error("Account-specific queries will require a user address parameter.");
}

// ============ Initialize Client ============

const client = new HyperliquidClient(walletAddress, privateKey, testnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "hyperliquid-mcp",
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
    // ========== Market Data ==========
    case "hyperliquid_get_meta":
      return client.getMeta();

    case "hyperliquid_get_all_mids":
      return client.getAllMids();

    case "hyperliquid_get_l2_book":
      return client.getL2Book(args.coin as string);

    case "hyperliquid_get_candles":
      return client.getCandles({
        coin: args.coin as string,
        interval: args.interval as string,
        startTime: args.startTime as number,
        endTime: args.endTime as number,
      });

    case "hyperliquid_get_funding_history":
      return client.getFundingHistory({
        coin: args.coin as string,
        startTime: args.startTime as number,
        endTime: args.endTime as number,
      });

    // ========== Account ==========
    case "hyperliquid_get_user_state":
      return client.getUserState(args.user as string);

    case "hyperliquid_get_open_orders":
      return client.getOpenOrders(args.user as string);

    case "hyperliquid_get_user_fills":
      return client.getUserFills(args.user as string);

    case "hyperliquid_get_user_funding":
      return client.getUserFunding({
        user: args.user as string,
        startTime: args.startTime as number,
        endTime: args.endTime as number,
      });

    case "hyperliquid_get_user_rate_limit":
      return client.getUserRateLimit(args.user as string);

    // ========== Trading ==========
    // Note: Trading operations require wallet signature
    // These are placeholder implementations
    case "hyperliquid_place_order":
      return {
        error: "Trading requires wallet signature. Use the official SDK.",
        hint: "See https://github.com/hyperliquid-dex/hyperliquid-python-sdk",
      };

    case "hyperliquid_cancel_order":
      return {
        error: "Trading requires wallet signature. Use the official SDK.",
        hint: "See https://github.com/hyperliquid-dex/hyperliquid-python-sdk",
      };

    case "hyperliquid_update_leverage":
      return {
        error: "Trading requires wallet signature. Use the official SDK.",
        hint: "See https://github.com/hyperliquid-dex/hyperliquid-python-sdk",
      };

    // ========== Utility ==========
    case "hyperliquid_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "hyperliquid://info":
      return {
        name: "Hyperliquid API",
        description: "Decentralized perpetual exchange on Arbitrum",
        features: [
          "Perpetual trading",
          "Up to 50x leverage",
          "On-chain settlement",
          "No KYC required",
        ],
        endpoints: {
          info: "https://api.hyperliquid.xyz/info",
          exchange: "https://api.hyperliquid.xyz/exchange",
          websocket: "wss://api.hyperliquid.xyz/ws",
          testnet: "https://api.hyperliquid-testnet.xyz",
        },
        documentation: "https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api",
      };

    case "hyperliquid://order-types":
      return {
        orderTypes: ORDER_TYPES,
        marginModes: MARGIN_MODES,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Hyperliquid MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
