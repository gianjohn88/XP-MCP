#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { MailchimpClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new MailchimpClient(process.env.MAILCHIMP_API_KEY || '');
const server = new Server({ name: "mailchimp-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "mailchimp_get_lists": result = await client.getLists(); break;
      case "mailchimp_get_list_members": result = await client.getListMembers(args?.listId as string, args?.count as number); break;
      case "mailchimp_add_member": result = await client.addMember(args?.listId as string, args?.email as string, args?.status as string); break;
      case "mailchimp_update_member": result = await client.updateMember(args?.listId as string, args?.email as string, args?.data as Record<string, unknown>); break;
      case "mailchimp_get_campaigns": result = await client.getCampaigns(args?.count as number); break;
      case "mailchimp_create_campaign": result = await client.createCampaign(args?.listId as string, args?.subject as string, args?.fromName as string, args?.replyTo as string); break;
      case "mailchimp_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "mailchimp://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Mailchimp API", docs: "https://mailchimp.com/developer/marketing/api/" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Mailchimp MCP Server running"); }
main().catch(console.error);
