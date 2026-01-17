#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { GoogleClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new GoogleClient(process.env.GOOGLE_ACCESS_TOKEN || '');
const server = new Server({ name: "google-api-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "google_drive_list": result = await client.driveList(args?.pageSize as number); break;
      case "google_drive_get": result = await client.driveGet(args?.fileId as string); break;
      case "google_sheets_get": result = await client.sheetsGet(args?.spreadsheetId as string, args?.range as string); break;
      case "google_sheets_update": result = await client.sheetsUpdate(args?.spreadsheetId as string, args?.range as string, args?.values as unknown[][]); break;
      case "google_docs_get": result = await client.docsGet(args?.documentId as string); break;
      case "google_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "google://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Google API", docs: "https://developers.google.com/apis-explorer" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Google API MCP Server running"); }
main().catch(console.error);
