#!/usr/bin/env node
/**
 * Lighter MCP Server
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { LighterClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const address = process.env.LIGHTER_ADDRESS;
const privateKey = process.env.LIGHTER_PRIVATE_KEY;
const testnet = process.env.LIGHTER_TESTNET === 'true';

const client = new LighterClient(address, privateKey, testnet);

const server = new Server(
  { name: "lighter-mcp", version: "1.0.0" },
  { capabilities: { tools: {}, resources: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "lighter_get_markets": result = await client.getMarkets(); break;
      case "lighter_get_market": result = await client.getMarket(args?.marketId as string); break;
      case "lighter_get_orderbook": result = await client.getOrderbook(args as any); break;
      case "lighter_get_trades": result = await client.getTrades(args as any); break;
      case "lighter_get_candles": result = await client.getCandles(args as any); break;
      case "lighter_create_order": result = await client.createOrder(args as any); break;
      case "lighter_cancel_order": result = await client.cancelOrder(args?.orderId as string); break;
      case "lighter_get_orders": result = await client.getOrders(args as any); break;
      case "lighter_get_order": result = await client.getOrder(args?.orderId as string); break;
      case "lighter_get_account": result = await client.getAccount(); break;
      case "lighter_get_positions": result = await client.getPositions(); break;
      case "lighter_get_balances": result = await client.getBalances(); break;
      case "lighter_get_fills": result = await client.getFills(args as any); break;
      case "lighter_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) {
    return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }, null, 2) }], isError: true };
  }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;
  if (uri === "lighter://info") {
    return {
      contents: [{
        uri,
        mimeType: "application/json",
        text: JSON.stringify({
          name: "Lighter DEX",
          description: "High-performance decentralized exchange",
          documentation: "https://docs.lighter.xyz/",
        }, null, 2),
      }],
    };
  }
  throw new Error(`Unknown resource: ${uri}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Lighter MCP Server running on stdio");
}

main().catch(console.error);
