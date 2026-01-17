#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { DiscordClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new DiscordClient(process.env.DISCORD_BOT_TOKEN || '');
const server = new Server({ name: "discord-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "discord_send_message": result = await client.sendMessage(args?.channel_id as string, args?.content as string); break;
      case "discord_get_channel": result = await client.getChannel(args?.channel_id as string); break;
      case "discord_get_guild": result = await client.getGuild(args?.guild_id as string); break;
      case "discord_get_user": result = await client.getUser(args?.user_id as string); break;
      case "discord_get_messages": result = await client.getMessages(args?.channel_id as string, args?.limit as number); break;
      case "discord_delete_message": result = await client.deleteMessage(args?.channel_id as string, args?.message_id as string); break;
      case "discord_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "discord://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Discord API", docs: "https://discord.com/developers/docs/" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Discord MCP Server running"); }
main().catch(console.error);
