#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { RedditClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new RedditClient(process.env.REDDIT_ACCESS_TOKEN || '');
const server = new Server({ name: "reddit-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "reddit_get_subreddit": result = await client.getSubreddit(args?.name as string); break;
      case "reddit_get_posts": result = await client.getPosts(args?.subreddit as string, args?.sort as string, args?.limit as number); break;
      case "reddit_get_post": result = await client.getPost(args?.id as string); break;
      case "reddit_get_comments": result = await client.getComments(args?.post_id as string); break;
      case "reddit_search": result = await client.search(args?.query as string, args?.limit as number); break;
      case "reddit_get_user": result = await client.getUser(args?.username as string); break;
      case "reddit_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "reddit://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Reddit API", docs: "https://www.reddit.com/dev/api/" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Reddit MCP Server running"); }
main().catch(console.error);
