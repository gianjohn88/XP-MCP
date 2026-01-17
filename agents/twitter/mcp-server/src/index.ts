#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { TwitterClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new TwitterClient(process.env.TWITTER_BEARER_TOKEN || '');
const server = new Server({ name: "twitter-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "twitter_post_tweet": result = await client.postTweet(args?.text as string); break;
      case "twitter_get_tweet": result = await client.getTweet(args?.id as string); break;
      case "twitter_delete_tweet": result = await client.deleteTweet(args?.id as string); break;
      case "twitter_search_tweets": result = await client.searchTweets(args?.query as string, args?.max_results as number); break;
      case "twitter_get_user": result = await client.getUser(args?.id as string); break;
      case "twitter_get_user_by_username": result = await client.getUserByUsername(args?.username as string); break;
      case "twitter_get_user_tweets": result = await client.getUserTweets(args?.user_id as string, args?.max_results as number); break;
      case "twitter_get_followers": result = await client.getFollowers(args?.user_id as string); break;
      case "twitter_get_following": result = await client.getFollowing(args?.user_id as string); break;
      case "twitter_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "twitter://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "X (Twitter) API", docs: "https://developer.x.com/en/docs/x-api" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Twitter MCP Server running"); }
main().catch(console.error);
