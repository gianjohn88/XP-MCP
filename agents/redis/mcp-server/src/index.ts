#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { RedisClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new RedisClient(process.env.REDIS_URL || 'redis://localhost:6379');
const server = new Server({ name: "redis-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "redis_get": result = await client.get(args?.key as string); break;
      case "redis_set": result = await client.set(args?.key as string, args?.value as string, args?.ttl as number); break;
      case "redis_del": result = await client.del(args?.key as string); break;
      case "redis_hget": result = await client.hGet(args?.key as string, args?.field as string); break;
      case "redis_hset": result = await client.hSet(args?.key as string, args?.field as string, args?.value as string); break;
      case "redis_hgetall": result = await client.hGetAll(args?.key as string); break;
      case "redis_lpush": result = await client.lPush(args?.key as string, args?.value as string); break;
      case "redis_lrange": result = await client.lRange(args?.key as string, args?.start as number, args?.stop as number); break;
      case "redis_keys": result = await client.keys(args?.pattern as string); break;
      case "redis_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "redis://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Redis", docs: "https://redis.io/docs/latest/apis/" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Redis MCP Server running"); }
main().catch(console.error);
