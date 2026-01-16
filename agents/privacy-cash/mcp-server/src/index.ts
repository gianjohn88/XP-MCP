#!/usr/bin/env node
/**
 * Privacy Cash MCP Server
 * 
 * Privacy layer for Solana - SOL and SPL token private transactions.
 * Reference: https://github.com/Privacy-Cash/privacy-cash-sdk
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { PrivacyCashClient, SUPPORTED_TOKENS } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, PRIVACY_TIPS } from "./resources/index.js";

// ============ Configuration ============

const privateKey = process.env.SOLANA_PRIVATE_KEY;
const rpcUrl = process.env.SOLANA_RPC_URL;
const network = (process.env.SOLANA_NETWORK || 'mainnet-beta') as 'mainnet-beta' | 'devnet';

if (!privateKey) {
  console.error("Warning: SOLANA_PRIVATE_KEY not set. Deposit/withdraw operations will fail.");
  console.error("Read-only operations (balance checks, status) will still work.");
}

// ============ Initialize Client ============

const client = new PrivacyCashClient({
  privateKey,
  rpcUrl,
  network,
});

// ============ MCP Server ============

const server = new Server(
  {
    name: "privacy-cash-mcp",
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
    // ========== SOL Operations ==========
    case "privacy_cash_deposit_sol":
      return client.depositSOL(args.amount as number);

    case "privacy_cash_withdraw_sol":
      return client.withdrawSOL(
        args.amount as number,
        args.recipient as string
      );

    case "privacy_cash_get_private_balance_sol":
      return client.getPrivateBalanceSOL();

    // ========== SPL Token Operations ==========
    case "privacy_cash_deposit_spl":
      return client.depositSPL(
        args.mint as string,
        args.amount as number
      );

    case "privacy_cash_withdraw_spl":
      return client.withdrawSPL(
        args.mint as string,
        args.amount as number,
        args.recipient as string
      );

    case "privacy_cash_get_private_balance_spl":
      return client.getPrivateBalanceSPL(args.mint as string);

    // ========== Utility ==========
    case "privacy_cash_get_supported_tokens":
      return client.getSupportedTokens();

    case "privacy_cash_get_relayer_status":
      return client.getRelayerStatus();

    case "privacy_cash_estimate_fees":
      return client.estimateFees(
        args.operation as 'deposit' | 'withdraw',
        args.amount as number
      );

    case "privacy_cash_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "privacy-cash://info":
      return {
        name: "Privacy Cash",
        version: "1.0.0",
        description: "Privacy layer for Solana - private SOL and SPL token transactions",
        features: [
          "Private SOL deposits and withdrawals",
          "Private SPL token transactions (USDC, USDT)",
          "Relayer-based architecture for privacy",
          "Audited by Zigtur",
        ],
        sdk: "https://github.com/Privacy-Cash/privacy-cash-sdk",
        requirements: "Node.js 24+",
      };

    case "privacy-cash://supported-tokens":
      return {
        description: "SPL tokens supported for private transactions",
        tokens: SUPPORTED_TOKENS,
      };

    case "privacy-cash://privacy-tips":
      return {
        description: "Best practices for maintaining transaction privacy",
        tips: PRIVACY_TIPS,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Privacy Cash MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
