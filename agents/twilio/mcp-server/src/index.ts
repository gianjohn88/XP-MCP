#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { TwilioClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new TwilioClient(process.env.TWILIO_ACCOUNT_SID || '', process.env.TWILIO_AUTH_TOKEN || '');
const server = new Server({ name: "twilio-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "twilio_send_sms": result = await client.sendSms(args?.to as string, args?.from as string, args?.body as string); break;
      case "twilio_get_message": result = await client.getMessage(args?.sid as string); break;
      case "twilio_list_messages": result = await client.listMessages(args?.limit as number); break;
      case "twilio_make_call": result = await client.makeCall(args?.to as string, args?.from as string, args?.twiml as string); break;
      case "twilio_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "twilio://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Twilio API", docs: "https://www.twilio.com/docs/usage/api" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Twilio MCP Server running"); }
main().catch(console.error);
