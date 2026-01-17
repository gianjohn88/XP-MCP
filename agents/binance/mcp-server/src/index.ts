#!/usr/bin/env node
/**
 * Binance MCP Server
 * 
 * Spot trading on Binance.
 * Reference: https://developers.binance.com/docs/binance-spot-api-docs/rest-api
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { BinanceClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, ORDER_TYPES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.BINANCE_API_KEY;
const secretKey = process.env.BINANCE_SECRET_KEY;
const testnet = process.env.BINANCE_TESTNET === 'true';

if (!apiKey || !secretKey) {
  console.error("Warning: BINANCE_API_KEY and BINANCE_SECRET_KEY not set.");
  console.error("Only public endpoints will work.");
}

// ============ Initialize Client ============

const client = new BinanceClient(apiKey, secretKey, testnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "binance-mcp",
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
    case "binance_get_exchange_info":
      return client.getExchangeInfo(args.symbol as string);

    case "binance_get_orderbook":
      return client.getOrderBook(args.symbol as string, args.limit as number);

    case "binance_get_trades":
      return client.getTrades(args.symbol as string, args.limit as number);

    case "binance_get_klines":
      return client.getKlines({
        symbol: args.symbol as string,
        interval: args.interval as string,
        startTime: args.startTime as number,
        endTime: args.endTime as number,
        limit: args.limit as number,
      });

    case "binance_get_ticker_24h":
      return client.getTicker24h(args.symbol as string);

    case "binance_get_ticker_price":
      return client.getTickerPrice(args.symbol as string);

    case "binance_get_avg_price":
      return client.getAvgPrice(args.symbol as string);

    // ========== Trading ==========
    case "binance_create_order":
      return client.createOrder({
        symbol: args.symbol as string,
        side: args.side as 'BUY' | 'SELL',
        type: args.type as string,
        timeInForce: args.timeInForce as string,
        quantity: args.quantity as string,
        quoteOrderQty: args.quoteOrderQty as string,
        price: args.price as string,
        stopPrice: args.stopPrice as string,
        newOrderRespType: args.newOrderRespType as string,
      });

    case "binance_cancel_order":
      return client.cancelOrder(args.symbol as string, args.orderId as number);

    case "binance_cancel_all_orders":
      return client.cancelAllOrders(args.symbol as string);

    case "binance_get_order":
      return client.getOrder(args.symbol as string, args.orderId as number);

    case "binance_get_open_orders":
      return client.getOpenOrders(args.symbol as string);

    case "binance_get_all_orders":
      return client.getAllOrders(args.symbol as string, args.limit as number);

    // ========== Account ==========
    case "binance_get_account":
      return client.getAccount();

    case "binance_get_my_trades":
      return client.getMyTrades(args.symbol as string, args.limit as number);

    // ========== Utility ==========
    case "binance_get_server_time":
      return client.getServerTime();

    case "binance_ping":
      return client.ping();

    case "binance_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "binance://info":
      return {
        name: "Binance Spot API",
        version: "v3",
        description: "World's largest cryptocurrency exchange",
        features: [
          "Spot trading",
          "Market data",
          "Account management",
          "WebSocket streams",
        ],
        endpoints: {
          rest: "https://api.binance.com",
          websocket: "wss://stream.binance.com:9443",
          testnet: "https://testnet.binance.vision",
        },
        documentation: "https://developers.binance.com/docs/binance-spot-api-docs/rest-api",
      };

    case "binance://order-types":
      return ORDER_TYPES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Binance MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
