#!/usr/bin/env node
/**
 * Kalshi MCP Server
 * 
 * Event contract trading platform.
 * Reference: https://docs.kalshi.com/welcome
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { KalshiClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, ORDER_TYPES, ORDER_ACTIONS, ORDER_SIDES } from "./resources/index.js";

// ============ Configuration ============

const apiKeyId = process.env.KALSHI_API_KEY_ID;
const privateKey = process.env.KALSHI_PRIVATE_KEY;
const demo = process.env.KALSHI_DEMO === 'true';

if (!apiKeyId || !privateKey) {
  console.error("Note: KALSHI_API_KEY_ID and KALSHI_PRIVATE_KEY not set. Authenticated operations will fail.");
}

// ============ Initialize Client ============

const client = new KalshiClient(apiKeyId, privateKey, demo);

// ============ MCP Server ============

const server = new Server(
  {
    name: "kalshi-mcp",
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
    // ========== Markets ==========
    case "kalshi_get_markets":
      return client.getMarkets(args as Parameters<typeof client.getMarkets>[0]);

    case "kalshi_get_market":
      return client.getMarket(args.ticker as string);

    case "kalshi_get_market_orderbook":
      return client.getMarketOrderbook(args as Parameters<typeof client.getMarketOrderbook>[0]);

    case "kalshi_get_market_history":
      return client.getMarketHistory(args as Parameters<typeof client.getMarketHistory>[0]);

    // ========== Events ==========
    case "kalshi_get_events":
      return client.getEvents(args as Parameters<typeof client.getEvents>[0]);

    case "kalshi_get_event":
      return client.getEvent(args as Parameters<typeof client.getEvent>[0]);

    // ========== Series ==========
    case "kalshi_get_series":
      return client.getSeries();

    // ========== Orders ==========
    case "kalshi_create_order":
      return client.createOrder(args as Parameters<typeof client.createOrder>[0]);

    case "kalshi_get_order":
      return client.getOrder(args.order_id as string);

    case "kalshi_get_orders":
      return client.getOrders(args as Parameters<typeof client.getOrders>[0]);

    case "kalshi_cancel_order":
      return client.cancelOrder(args.order_id as string);

    case "kalshi_batch_create_orders":
      return client.batchCreateOrders(args.orders as Parameters<typeof client.batchCreateOrders>[0]);

    case "kalshi_batch_cancel_orders":
      return client.batchCancelOrders(args.order_ids as string[]);

    // ========== Positions ==========
    case "kalshi_get_positions":
      return client.getPositions(args as Parameters<typeof client.getPositions>[0]);

    // ========== Portfolio ==========
    case "kalshi_get_balance":
      return client.getBalance();

    // ========== Fills ==========
    case "kalshi_get_fills":
      return client.getFills(args as Parameters<typeof client.getFills>[0]);

    // ========== Settlements ==========
    case "kalshi_get_settlements":
      return client.getSettlements(args as Parameters<typeof client.getSettlements>[0]);

    // ========== Utility ==========
    case "kalshi_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "kalshi://info":
      return {
        name: "Kalshi API",
        description: "Regulated event contract exchange",
        features: [
          "Event contracts on real-world events",
          "Binary and scalar markets",
          "Order book trading",
          "Position tracking",
          "Settlement history",
        ],
        endpoints: {
          production: "https://trading-api.kalshi.com/trade-api/v2",
          demo: "https://demo-api.kalshi.co/trade-api/v2",
        },
        documentation: "https://docs.kalshi.com/welcome",
      };

    case "kalshi://order-types":
      return {
        types: ORDER_TYPES,
        actions: ORDER_ACTIONS,
        sides: ORDER_SIDES,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Kalshi MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
