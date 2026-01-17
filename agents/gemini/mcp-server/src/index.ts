#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { GeminiClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) console.error("Warning: GEMINI_API_KEY not set");

const client = new GeminiClient(apiKey || '');
const server = new Server({ name: "gemini-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "gemini_generate_content": result = await client.generateContent(args as any); break;
      case "gemini_chat": result = await client.chat(args as any); break;
      case "gemini_analyze_image": result = await client.analyzeImage(args as any); break;
      case "gemini_embed_content": result = await client.embedContent(args as any); break;
      case "gemini_list_models": result = await client.listModels(); break;
      case "gemini_get_model": result = await client.getModel(args?.model as string); break;
      case "gemini_count_tokens": result = await client.countTokens(args as any); break;
      case "gemini_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) {
    return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true };
  }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;
  let content: unknown;
  if (uri === "gemini://info") {
    content = { name: "Google Gemini API", description: "Multimodal AI model", documentation: "https://ai.google.dev/gemini-api/docs" };
  } else if (uri === "gemini://models") {
    content = { models: ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.0-pro", "text-embedding-004"] };
  } else {
    throw new Error(`Unknown resource: ${uri}`);
  }
  return { contents: [{ uri, mimeType: "application/json", text: JSON.stringify(content, null, 2) }] };
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Gemini MCP Server running");
}
main().catch(console.error);
