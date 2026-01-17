#!/usr/bin/env node
/**
 * Coinbase Exchange MCP Server
 * 
 * Professional trading API.
 * Reference: https://docs.cdp.coinbase.com/exchange/docs/welcome
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { CoinbaseClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, ORDER_TYPES, TIME_IN_FORCE } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.COINBASE_API_KEY;
const apiSecret = process.env.COINBASE_API_SECRET;
const passphrase = process.env.COINBASE_PASSPHRASE;
const sandbox = process.env.COINBASE_SANDBOX === 'true';

if (!apiKey || !apiSecret || !passphrase) {
  console.error("Warning: COINBASE_API_KEY, COINBASE_API_SECRET, and COINBASE_PASSPHRASE not set.");
  console.error("Only public endpoints will work.");
}

// ============ Initialize Client ============

const client = new CoinbaseClient(apiKey, apiSecret, passphrase, sandbox);

// ============ MCP Server ============

const server = new Server(
  {
    name: "coinbase-mcp",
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
    case "coinbase_get_products":
      return client.getProducts();

    case "coinbase_get_product":
      return client.getProduct(args.product_id as string);

    case "coinbase_get_product_book":
      return client.getProductBook(args.product_id as string, args.level as number);

    case "coinbase_get_product_ticker":
      return client.getProductTicker(args.product_id as string);

    case "coinbase_get_product_trades":
      return client.getProductTrades(args.product_id as string, args.limit as number);

    case "coinbase_get_product_candles":
      return client.getProductCandles({
        productId: args.product_id as string,
        granularity: args.granularity as number,
        start: args.start as string,
        end: args.end as string,
      });

    case "coinbase_get_product_stats":
      return client.getProductStats(args.product_id as string);

    // ========== Trading ==========
    case "coinbase_create_order":
      return client.createOrder({
        product_id: args.product_id as string,
        side: args.side as 'buy' | 'sell',
        type: args.type as 'limit' | 'market' | 'stop',
        size: args.size as string,
        price: args.price as string,
        funds: args.funds as string,
        time_in_force: args.time_in_force as string,
        post_only: args.post_only as boolean,
        client_oid: args.client_oid as string,
      });

    case "coinbase_cancel_order":
      return client.cancelOrder(args.order_id as string);

    case "coinbase_cancel_all_orders":
      return client.cancelAllOrders(args.product_id as string);

    case "coinbase_get_orders":
      return client.getOrders({
        status: args.status as string,
        product_id: args.product_id as string,
        limit: args.limit as number,
      });

    case "coinbase_get_order":
      return client.getOrder(args.order_id as string);

    case "coinbase_get_fills":
      return client.getFills({
        product_id: args.product_id as string,
        order_id: args.order_id as string,
        limit: args.limit as number,
      });

    // ========== Account ==========
    case "coinbase_get_accounts":
      return client.getAccounts();

    case "coinbase_get_account":
      return client.getAccount(args.account_id as string);

    case "coinbase_get_account_history":
      return client.getAccountHistory(args.account_id as string);

    case "coinbase_get_account_holds":
      return client.getAccountHolds(args.account_id as string);

    // ========== Utility ==========
    case "coinbase_get_time":
      return client.getTime();

    case "coinbase_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "coinbase://info":
      return {
        name: "Coinbase Exchange API",
        description: "Professional cryptocurrency trading platform",
        features: [
          "Spot trading",
          "Market data",
          "Order management",
          "Account management",
        ],
        endpoints: {
          rest: "https://api.exchange.coinbase.com",
          sandbox: "https://api-public.sandbox.exchange.coinbase.com",
          websocket: "wss://ws-feed.exchange.coinbase.com",
        },
        documentation: "https://docs.cdp.coinbase.com/exchange/docs/welcome",
      };

    case "coinbase://order-types":
      return {
        orderTypes: ORDER_TYPES,
        timeInForce: TIME_IN_FORCE,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Coinbase Exchange MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
