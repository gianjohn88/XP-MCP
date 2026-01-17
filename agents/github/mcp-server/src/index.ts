#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { GitHubClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new GitHubClient(process.env.GITHUB_TOKEN || '');
const server = new Server({ name: "github-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "github_get_repo": result = await client.getRepo(args?.owner as string, args?.repo as string); break;
      case "github_list_repos": result = await client.listRepos(args?.username as string); break;
      case "github_get_issues": result = await client.getIssues(args?.owner as string, args?.repo as string); break;
      case "github_create_issue": result = await client.createIssue(args?.owner as string, args?.repo as string, args?.title as string, args?.body as string); break;
      case "github_get_pull_requests": result = await client.getPullRequests(args?.owner as string, args?.repo as string); break;
      case "github_create_pull_request": result = await client.createPullRequest(args?.owner as string, args?.repo as string, args?.title as string, args?.head as string, args?.base as string, args?.body as string); break;
      case "github_get_user": result = await client.getUser(args?.username as string); break;
      case "github_search_repos": result = await client.searchRepos(args?.query as string); break;
      case "github_get_contents": result = await client.getContents(args?.owner as string, args?.repo as string, args?.path as string); break;
      case "github_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "github://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "GitHub API", docs: "https://docs.github.com/en/rest" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("GitHub MCP Server running"); }
main().catch(console.error);
