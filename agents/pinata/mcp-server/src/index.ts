#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { PinataClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new PinataClient(process.env.PINATA_JWT || '');
const server = new Server({ name: "pinata-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "pinata_pin_json": result = await client.pinJson(args?.content as Record<string, unknown>, args?.name as string); break;
      case "pinata_unpin": result = await client.unpin(args?.cid as string); break;
      case "pinata_list_pins": result = await client.listPins(args?.status as string, args?.pageLimit as number); break;
      case "pinata_get_pin": result = await client.getPin(args?.cid as string); break;
      case "pinata_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "pinata://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Pinata API", docs: "https://docs.pinata.cloud/" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Pinata MCP Server running"); }
main().catch(console.error);
