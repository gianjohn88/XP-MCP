#!/usr/bin/env node
/**
 * Sol Incinerator MCP Server
 * 
 * Solana wallet cleanup tool.
 * Reference: https://docs.sol-incinerator.com/api
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { IncineratorClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, ASSET_TYPES, RENT_VALUES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.INCINERATOR_API_KEY;

// API key is optional for status endpoint
if (!apiKey) {
  console.error("Warning: INCINERATOR_API_KEY not set. Only status endpoint will work.");
}

// ============ Initialize Client ============

const client = new IncineratorClient(apiKey);

// ============ MCP Server ============

const server = new Server(
  {
    name: "sol-incinerator-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// ============ Tool Handlers ============

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    const result = await routeToolCall(name, args || {});

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: message,
              tool: name,
              timestamp: new Date().toISOString(),
            },
            null,
            2
          ),
        },
      ],
      isError: true,
    };
  }
});

// ============ Resource Handlers ============

server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return { resources: RESOURCES };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  const content = await handleResourceRequest(uri);

  return {
    contents: [
      {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(content, null, 2),
      },
    ],
  };
});

// ============ Tool Router ============

async function routeToolCall(
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    // ========== Status ==========
    case "incinerator_status":
      return client.getStatus();

    // ========== Burn ==========
    case "incinerator_burn":
      return client.burn({
        userPublicKey: args.userPublicKey as string,
        assetId: args.assetId as string,
        amount: args.amount as string,
        closeAccount: args.closeAccount as boolean ?? true,
        priorityFee: args.priorityFee as number,
      });

    case "incinerator_burn_preview":
      return client.burnPreview({
        userPublicKey: args.userPublicKey as string,
        assetId: args.assetId as string,
      });

    case "incinerator_burn_instructions":
      return client.burnInstructions({
        userPublicKey: args.userPublicKey as string,
        assetId: args.assetId as string,
        amount: args.amount as string,
        closeAccount: args.closeAccount as boolean,
      });

    // ========== Close ==========
    case "incinerator_close":
      return client.close({
        userPublicKey: args.userPublicKey as string,
        tokenAccount: args.tokenAccount as string,
        priorityFee: args.priorityFee as number,
      });

    case "incinerator_close_instructions":
      return client.closeInstructions({
        userPublicKey: args.userPublicKey as string,
        tokenAccount: args.tokenAccount as string,
      });

    // ========== Batch ==========
    case "incinerator_batch_close_all":
      return client.batchCloseAll({
        userPublicKey: args.userPublicKey as string,
        priorityFee: args.priorityFee as number,
      });

    case "incinerator_batch_close_all_preview":
      return client.batchCloseAllPreview({
        userPublicKey: args.userPublicKey as string,
      });

    case "incinerator_batch_close_all_instructions":
      return client.batchCloseAllInstructions({
        userPublicKey: args.userPublicKey as string,
      });

    // ========== Utility ==========
    case "incinerator_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "incinerator://info":
      return {
        name: "Sol Incinerator API",
        version: "v1",
        description: "Solana wallet cleanup tool",
        features: [
          "Burn unwanted tokens and NFTs",
          "Close empty token accounts",
          "Reclaim SOL rent",
          "Batch operations",
        ],
        baseUrl: "https://v1.api.sol-incinerator.com",
        documentation: "https://docs.sol-incinerator.com/api",
        warning: "Burning is IRREVERSIBLE. Always preview first!",
      };

    case "incinerator://asset-types":
      return ASSET_TYPES;

    case "incinerator://rent-values":
      return RENT_VALUES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Sol Incinerator MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
