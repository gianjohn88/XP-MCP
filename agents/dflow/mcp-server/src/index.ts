#!/usr/bin/env node
/**
 * DFlow Swap MCP Server
 * 
 * Solana DEX aggregator with imperative and declarative swaps.
 * Reference: https://pond.dflow.net/swap-api-reference/introduction
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { DFlowClient, QuoteResponse } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, COMMON_TOKENS, SWAP_TYPES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.DFLOW_API_KEY;

if (!apiKey) {
  console.error("Error: DFLOW_API_KEY environment variable is required.");
  console.error("Get an API key from https://dflow.net");
  process.exit(1);
}

// ============ Initialize Client ============

const client = new DFlowClient(apiKey);

// ============ MCP Server ============

const server = new Server(
  {
    name: "dflow-mcp",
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
    // ========== Imperative Swap ==========
    case "dflow_get_quote":
      return client.getQuote({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        slippageBps: args.slippageBps as number,
        swapMode: args.swapMode as 'ExactIn' | 'ExactOut',
        onlyDirectRoutes: args.onlyDirectRoutes as boolean,
        dexes: args.dexes as string[],
        excludeDexes: args.excludeDexes as string[],
      });

    case "dflow_get_swap_transaction":
      return client.getSwapTransaction({
        quoteResponse: args.quoteResponse as QuoteResponse,
        userPublicKey: args.userPublicKey as string,
        wrapAndUnwrapSol: args.wrapAndUnwrapSol as boolean ?? true,
        computeUnitPriceMicroLamports: args.computeUnitPriceMicroLamports as number | 'auto',
        dynamicComputeUnitLimit: args.dynamicComputeUnitLimit as boolean,
      });

    case "dflow_get_swap_instructions":
      return client.getSwapInstructions({
        quoteResponse: args.quoteResponse as QuoteResponse,
        userPublicKey: args.userPublicKey as string,
      });

    // ========== Order API ==========
    case "dflow_get_order":
      return client.getOrder({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        slippageBps: args.slippageBps as number,
        userPublicKey: args.userPublicKey as string,
        executionMode: args.executionMode as 'sync' | 'async',
      });

    case "dflow_get_order_status":
      return client.getOrderStatus(args.orderId as string);

    // ========== Declarative Swap ==========
    case "dflow_submit_intent":
      return client.submitIntent({
        inputMint: args.inputMint as string,
        outputMint: args.outputMint as string,
        amount: args.amount as string,
        minOutputAmount: args.minOutputAmount as string,
        userPublicKey: args.userPublicKey as string,
        expiresAt: args.expiresAt as number,
      });

    case "dflow_get_intent_status":
      return client.getIntentStatus(args.intentId as string);

    // ========== Token & Venue ==========
    case "dflow_get_tokens":
      return client.getTokens();

    case "dflow_get_venues":
      return client.getVenues();

    // ========== Utility ==========
    case "dflow_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "dflow://info":
      return {
        name: "DFlow Swap API",
        version: "v1",
        description: "Solana DEX aggregator with imperative and declarative swaps",
        features: [
          "Imperative Swaps - Full control over route",
          "Declarative Swaps - Intent-based execution",
          "Order API - Unified quote + transaction",
          "Token & Venue discovery",
        ],
        baseUrl: "https://quote-api.dflow.net",
        documentation: "https://pond.dflow.net/swap-api-reference/introduction",
      };

    case "dflow://swap-types":
      return SWAP_TYPES;

    case "dflow://common-tokens":
      return {
        description: "Commonly traded tokens on Solana",
        tokens: COMMON_TOKENS,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("DFlow MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
