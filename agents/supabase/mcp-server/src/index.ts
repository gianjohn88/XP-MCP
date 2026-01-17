#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { SupabaseClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new SupabaseClient(process.env.SUPABASE_PROJECT_REF || '', process.env.SUPABASE_API_KEY || '');
const server = new Server({ name: "supabase-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "supabase_query": result = await client.query(args?.table as string, args?.select as string, args?.filters as Record<string, string>); break;
      case "supabase_insert": result = await client.insert(args?.table as string, args?.data as Record<string, unknown>); break;
      case "supabase_update": result = await client.update(args?.table as string, args?.data as Record<string, unknown>, args?.filters as Record<string, string>); break;
      case "supabase_delete": result = await client.delete(args?.table as string, args?.filters as Record<string, string>); break;
      case "supabase_rpc": result = await client.rpc(args?.functionName as string, args?.params as Record<string, unknown> || {}); break;
      case "supabase_storage_list": result = await client.storageList(args?.bucket as string, args?.path as string); break;
      case "supabase_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "supabase://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Supabase API", docs: "https://supabase.com/docs" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Supabase MCP Server running"); }
main().catch(console.error);
