#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { SalesforceClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new SalesforceClient(process.env.SF_INSTANCE_URL || '', process.env.SF_ACCESS_TOKEN || '');
const server = new Server({ name: "salesforce-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "sf_query": result = await client.query(args?.soql as string); break;
      case "sf_search": result = await client.search(args?.sosl as string); break;
      case "sf_get_record": result = await client.getRecord(args?.sobject as string, args?.id as string); break;
      case "sf_create_record": result = await client.createRecord(args?.sobject as string, args?.data as Record<string, unknown>); break;
      case "sf_update_record": await client.updateRecord(args?.sobject as string, args?.id as string, args?.data as Record<string, unknown>); result = { success: true }; break;
      case "sf_delete_record": await client.deleteRecord(args?.sobject as string, args?.id as string); result = { success: true }; break;
      case "sf_describe": result = await client.describe(args?.sobject as string); break;
      case "sf_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "salesforce://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Salesforce API", docs: "https://developer.salesforce.com/docs/apis" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Salesforce MCP Server running"); }
main().catch(console.error);
