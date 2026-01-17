#!/usr/bin/env node
/**
 * Bybit MCP Server
 * 
 * V5 Unified API for trading.
 * Reference: https://bybit-exchange.github.io/docs/v5/intro
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { BybitClient, Category } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, CATEGORIES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.BYBIT_API_KEY;
const secretKey = process.env.BYBIT_SECRET_KEY;
const testnet = process.env.BYBIT_TESTNET === 'true';

if (!apiKey || !secretKey) {
  console.error("Warning: BYBIT_API_KEY and BYBIT_SECRET_KEY not set.");
  console.error("Only public endpoints will work.");
}

// ============ Initialize Client ============

const client = new BybitClient(apiKey, secretKey, testnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "bybit-mcp",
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
    case "bybit_get_instruments":
      return client.getInstruments(args.category as Category, args.symbol as string);

    case "bybit_get_orderbook":
      return client.getOrderBook(args.category as Category, args.symbol as string, args.limit as number);

    case "bybit_get_tickers":
      return client.getTickers(args.category as Category, args.symbol as string);

    case "bybit_get_klines":
      return client.getKlines({
        category: args.category as Category,
        symbol: args.symbol as string,
        interval: args.interval as string,
        limit: args.limit as number,
      });

    case "bybit_get_trades":
      return client.getTrades(args.category as Category, args.symbol as string, args.limit as number);

    case "bybit_get_funding_rate":
      return client.getFundingRateHistory({
        category: args.category as Category,
        symbol: args.symbol as string,
        limit: args.limit as number,
      });

    // ========== Trading ==========
    case "bybit_create_order":
      return client.createOrder({
        category: args.category as Category,
        symbol: args.symbol as string,
        side: args.side as 'Buy' | 'Sell',
        orderType: args.orderType as 'Market' | 'Limit',
        qty: args.qty as string,
        price: args.price as string,
        timeInForce: args.timeInForce as string,
        reduceOnly: args.reduceOnly as boolean,
        takeProfit: args.takeProfit as string,
        stopLoss: args.stopLoss as string,
      });

    case "bybit_amend_order":
      return client.amendOrder({
        category: args.category as Category,
        symbol: args.symbol as string,
        orderId: args.orderId as string,
        qty: args.qty as string,
        price: args.price as string,
      });

    case "bybit_cancel_order":
      return client.cancelOrder({
        category: args.category as Category,
        symbol: args.symbol as string,
        orderId: args.orderId as string,
      });

    case "bybit_cancel_all_orders":
      return client.cancelAllOrders(args.category as Category, args.symbol as string);

    case "bybit_get_open_orders":
      return client.getOpenOrders(args.category as Category, args.symbol as string);

    case "bybit_get_order_history":
      return client.getOrderHistory({
        category: args.category as Category,
        symbol: args.symbol as string,
        limit: args.limit as number,
      });

    // ========== Position ==========
    case "bybit_get_positions":
      return client.getPositions(args.category as Category, args.symbol as string);

    case "bybit_set_leverage":
      return client.setLeverage({
        category: args.category as Category,
        symbol: args.symbol as string,
        buyLeverage: args.buyLeverage as string,
        sellLeverage: args.sellLeverage as string,
      });

    case "bybit_set_trading_stop":
      return client.setTradingStop({
        category: args.category as Category,
        symbol: args.symbol as string,
        takeProfit: args.takeProfit as string,
        stopLoss: args.stopLoss as string,
      });

    // ========== Account ==========
    case "bybit_get_wallet_balance":
      return client.getWalletBalance(args.accountType as string);

    case "bybit_get_fee_rate":
      return client.getFeeRate(args.category as Category, args.symbol as string);

    // ========== Utility ==========
    case "bybit_get_server_time":
      return client.getServerTime();

    case "bybit_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "bybit://info":
      return {
        name: "Bybit V5 API",
        version: "v5",
        description: "Unified API for spot and derivatives trading",
        features: [
          "Spot trading",
          "USDT perpetuals",
          "Inverse perpetuals",
          "Options",
        ],
        endpoints: {
          rest: "https://api.bybit.com",
          testnet: "https://api-testnet.bybit.com",
          websocket: "wss://stream.bybit.com",
        },
        documentation: "https://bybit-exchange.github.io/docs/v5/intro",
      };

    case "bybit://categories":
      return CATEGORIES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Bybit MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
