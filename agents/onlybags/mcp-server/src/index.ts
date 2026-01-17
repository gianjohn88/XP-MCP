#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { OnlyBagsClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new OnlyBagsClient(process.env.ONLYBAGS_API_KEY);
const server = new Server({ name: "onlybags-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "onlybags_get_portfolios": result = await client.getPortfolios(args as any); break;
      case "onlybags_get_portfolio": result = await client.getPortfolio(args?.id as string); break;
      case "onlybags_get_portfolio_history": result = await client.getPortfolioHistory(args?.id as string, args as any); break;
      case "onlybags_get_traders": result = await client.getTraders(args as any); break;
      case "onlybags_get_trader": result = await client.getTrader(args?.id as string); break;
      case "onlybags_get_leaderboard": result = await client.getLeaderboard(args as any); break;
      case "onlybags_get_trades": result = await client.getTrades(args as any); break;
      case "onlybags_get_positions": result = await client.getPositions(); break;
      case "onlybags_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) {
    return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true };
  }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri === "onlybags://info") {
    return { contents: [{ uri: request.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "OnlyBAGs", description: "Social trading platform", documentation: "https://docs.bags.fm/" }) }] };
  }
  throw new Error(`Unknown resource`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("OnlyBAGs MCP Server running");
}
main().catch(console.error);
