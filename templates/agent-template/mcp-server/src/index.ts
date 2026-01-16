#!/usr/bin/env node
/**
 * {{NAME}} MCP Server
 * 
 * Provides AI agents with tools to interact with {{NAME}}'s APIs.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";

// ============ Configuration ============

const API_BASE = "https://api.{{name}}.com/v1";
const API_KEY = process.env.{{NAME}}_API_KEY || "";

// ============ API Functions ============

async function fetchResources(options: { limit?: number } = {}): Promise<any[]> {
  const params = new URLSearchParams();
  if (options.limit) params.set("limit", String(options.limit));
  
  const response = await fetch(`${API_BASE}/resources?${params}`, {
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
  });
  
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

async function fetchResource(id: string): Promise<any> {
  const response = await fetch(`${API_BASE}/resources/${id}`, {
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
  });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`Resource not found: ${id}`);
    }
    throw new Error(`API error: ${response.status}`);
  }
  
  return response.json();
}

// ============ Tool Schemas ============

const GetResourcesSchema = z.object({
  limit: z.number().min(1).max(100).optional().describe("Number of resources to return"),
});

const GetResourceSchema = z.object({
  id: z.string().describe("The resource ID"),
});

// ============ MCP Server ============

const server = new Server(
  {
    name: "{{name}}-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "{{name}}_get_resources",
        description: "List resources from {{NAME}}",
        inputSchema: {
          type: "object",
          properties: {
            limit: {
              type: "number",
              description: "Number of resources to return (1-100)",
            },
          },
        },
      },
      {
        name: "{{name}}_get_resource",
        description: "Get a specific resource by ID",
        inputSchema: {
          type: "object",
          properties: {
            id: {
              type: "string",
              description: "The resource ID",
            },
          },
          required: ["id"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "{{name}}_get_resources": {
        const parsed = GetResourcesSchema.parse(args);
        const resources = await fetchResources({ limit: parsed.limit || 10 });
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(resources, null, 2),
            },
          ],
        };
      }

      case "{{name}}_get_resource": {
        const parsed = GetResourceSchema.parse(args);
        const resource = await fetchResource(parsed.id);
        
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(resource, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return {
      content: [{ type: "text", text: `Error: ${message}` }],
      isError: true,
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("{{NAME}} MCP Server running on stdio");
}

main().catch(console.error);
