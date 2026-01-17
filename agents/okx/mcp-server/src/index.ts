#!/usr/bin/env node
/**
 * OKX MCP Server
 * 
 * V5 API for trading.
 * Reference: https://www.okx.com/docs-v5/en/
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { OKXClient, InstType } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, INST_TYPES, TRADE_MODES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.OKX_API_KEY;
const secretKey = process.env.OKX_SECRET_KEY;
const passphrase = process.env.OKX_PASSPHRASE;
const demo = process.env.OKX_DEMO === 'true';

if (!apiKey || !secretKey || !passphrase) {
  console.error("Warning: OKX_API_KEY, OKX_SECRET_KEY, and OKX_PASSPHRASE not set.");
  console.error("Only public endpoints will work.");
}

// ============ Initialize Client ============

const client = new OKXClient(apiKey, secretKey, passphrase, demo);

// ============ MCP Server ============

const server = new Server(
  {
    name: "okx-mcp",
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
    case "okx_get_instruments":
      return client.getInstruments(args.instType as InstType, args.instId as string);

    case "okx_get_orderbook":
      return client.getOrderBook(args.instId as string, args.sz as number);

    case "okx_get_ticker":
      return client.getTicker(args.instId as string);

    case "okx_get_tickers":
      return client.getTickers(args.instType as InstType);

    case "okx_get_trades":
      return client.getTrades(args.instId as string, args.limit as number);

    case "okx_get_candles":
      return client.getCandles({
        instId: args.instId as string,
        bar: args.bar as string,
        limit: args.limit as number,
      });

    case "okx_get_funding_rate":
      return client.getFundingRate(args.instId as string);

    // ========== Trading ==========
    case "okx_create_order":
      return client.createOrder({
        instId: args.instId as string,
        tdMode: args.tdMode as 'cash' | 'isolated' | 'cross',
        side: args.side as 'buy' | 'sell',
        ordType: args.ordType as 'market' | 'limit' | 'post_only' | 'fok' | 'ioc',
        sz: args.sz as string,
        px: args.px as string,
        posSide: args.posSide as string,
        reduceOnly: args.reduceOnly as boolean,
        tgtCcy: args.tgtCcy as string,
        clOrdId: args.clOrdId as string,
      });

    case "okx_cancel_order":
      return client.cancelOrder(
        args.instId as string,
        args.ordId as string,
        args.clOrdId as string
      );

    case "okx_cancel_all_orders":
      return client.cancelAllOrders(args.instType as InstType, args.instId as string);

    case "okx_amend_order":
      return client.amendOrder({
        instId: args.instId as string,
        ordId: args.ordId as string,
        newSz: args.newSz as string,
        newPx: args.newPx as string,
      });

    case "okx_get_order":
      return client.getOrder(args.instId as string, args.ordId as string);

    case "okx_get_open_orders":
      return client.getOpenOrders({
        instType: args.instType as InstType,
        instId: args.instId as string,
      });

    case "okx_get_order_history":
      return client.getOrderHistory({
        instType: args.instType as InstType,
        instId: args.instId as string,
        limit: args.limit as number,
      });

    // ========== Account ==========
    case "okx_get_balance":
      return client.getBalance(args.ccy as string);

    case "okx_get_positions":
      return client.getPositions({
        instType: args.instType as InstType,
        instId: args.instId as string,
      });

    case "okx_set_leverage":
      return client.setLeverage({
        instId: args.instId as string,
        lever: args.lever as string,
        mgnMode: args.mgnMode as 'isolated' | 'cross',
        posSide: args.posSide as string,
      });

    // ========== Utility ==========
    case "okx_get_time":
      return client.getTime();

    case "okx_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "okx://info":
      return {
        name: "OKX V5 API",
        version: "v5",
        description: "Unified API for spot and derivatives trading",
        features: [
          "Spot trading",
          "Margin trading",
          "Perpetual swaps",
          "Futures",
          "Options",
        ],
        endpoints: {
          rest: "https://www.okx.com",
          websocket: "wss://ws.okx.com:8443/ws/v5/public",
        },
        documentation: "https://www.okx.com/docs-v5/en/",
      };

    case "okx://inst-types":
      return {
        instrumentTypes: INST_TYPES,
        tradeModes: TRADE_MODES,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("OKX MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
