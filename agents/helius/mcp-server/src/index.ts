#!/usr/bin/env node
/**
 * Helius MCP Server
 * 
 * Complete API coverage for Helius Solana APIs:
 * - DAS (Digital Asset Standard)
 * - Enhanced Transactions
 * - RPC Enhanced Methods
 * - Webhooks
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { HeliusClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, TRANSACTION_TYPES, TRANSACTION_SOURCES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.HELIUS_API_KEY;

if (!apiKey) {
  console.error("Error: HELIUS_API_KEY environment variable is required.");
  console.error("Get your API key at https://dashboard.helius.dev");
  process.exit(1);
}

// ============ Initialize Client ============

const client = new HeliusClient(apiKey);

// ============ MCP Server ============

const server = new Server(
  {
    name: "helius-mcp",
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
    // ========== DAS APIs ==========
    case "helius_get_asset":
      return client.getAsset(args.id as string);

    case "helius_get_asset_batch":
      return client.getAssetBatch(args.ids as string[]);

    case "helius_get_assets_by_owner":
      return client.getAssetsByOwner({
        ownerAddress: args.ownerAddress as string,
        page: args.page as number,
        limit: args.limit as number,
        displayOptions: {
          showFungible: args.showFungible as boolean,
          showNativeBalance: args.showNativeBalance as boolean,
        },
      });

    case "helius_get_assets_by_creator":
      return client.getAssetsByCreator({
        creatorAddress: args.creatorAddress as string,
        onlyVerified: args.onlyVerified as boolean,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_get_assets_by_authority":
      return client.getAssetsByAuthority({
        authorityAddress: args.authorityAddress as string,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_get_assets_by_group":
      return client.getAssetsByGroup({
        groupKey: args.groupKey as string,
        groupValue: args.groupValue as string,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_search_assets":
      return client.searchAssets({
        ownerAddress: args.ownerAddress as string,
        creatorAddress: args.creatorAddress as string,
        creatorVerified: args.creatorVerified as boolean,
        compressed: args.compressed as boolean,
        burnt: args.burnt as boolean,
        frozen: args.frozen as boolean,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_get_asset_proof":
      return client.getAssetProof(args.id as string);

    case "helius_get_asset_proof_batch":
      return client.getAssetProofBatch(args.ids as string[]);

    case "helius_get_signatures_for_asset":
      return client.getSignaturesForAsset({
        id: args.id as string,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_get_token_accounts":
      return client.getTokenAccounts({
        owner: args.owner as string,
        mint: args.mint as string,
        page: args.page as number,
        limit: args.limit as number,
      });

    case "helius_get_nft_editions":
      return client.getNftEditions({
        mint: args.mint as string,
        page: args.page as number,
        limit: args.limit as number,
      });

    // ========== Enhanced Transactions APIs ==========
    case "helius_parse_transactions":
      return client.parseTransactions(args.signatures as string[]);

    case "helius_get_parsed_transaction_history":
      return client.getParsedTransactionHistory({
        address: args.address as string,
        type: args.type as string,
        source: args.source as string,
        before: args.before as string,
        until: args.until as string,
        limit: args.limit as number,
      });

    // ========== RPC Enhanced Methods ==========
    case "helius_get_priority_fee_estimate":
      return client.getPriorityFeeEstimate({
        accountKeys: args.accountKeys as string[],
        options: {
          priorityLevel: args.priorityLevel as 'Min' | 'Low' | 'Medium' | 'High' | 'VeryHigh' | 'UnsafeMax',
          includeAllPriorityFeeLevels: args.includeAllPriorityFeeLevels as boolean,
        },
      });

    case "helius_get_transactions_for_address":
      return client.getTransactionsForAddress({
        address: args.address as string,
        options: {
          limit: args.limit as number,
          before: args.before as string,
          until: args.until as string,
        },
      });

    // ========== Webhook APIs ==========
    case "helius_get_all_webhooks":
      return client.getAllWebhooks();

    case "helius_get_webhook":
      return client.getWebhook(args.webhookId as string);

    case "helius_create_webhook":
      return client.createWebhook({
        webhookURL: args.webhookURL as string,
        transactionTypes: args.transactionTypes as string[],
        accountAddresses: args.accountAddresses as string[],
        webhookType: args.webhookType as 'enhanced' | 'raw' | 'discord',
        authHeader: args.authHeader as string,
      });

    case "helius_edit_webhook":
      return client.editWebhook(args.webhookId as string, {
        webhookURL: args.webhookURL as string,
        transactionTypes: args.transactionTypes as string[],
        accountAddresses: args.accountAddresses as string[],
        webhookType: args.webhookType as 'enhanced' | 'raw' | 'discord',
      });

    case "helius_delete_webhook":
      return client.deleteWebhook(args.webhookId as string);

    case "helius_append_addresses_to_webhook":
      return client.appendAddressesToWebhook(
        args.webhookId as string,
        args.addresses as string[]
      );

    case "helius_remove_addresses_from_webhook":
      return client.removeAddressesFromWebhook(
        args.webhookId as string,
        args.addresses as string[]
      );

    // ========== Name Service ==========
    case "helius_get_names":
      return client.getNames(args.address as string);

    // ========== Balances ==========
    case "helius_get_balances":
      return client.getBalances(args.address as string);

    // ========== Utility ==========
    case "helius_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "helius://api/info":
      return {
        name: "Helius API",
        version: "1.0.0",
        description: "Solana's most powerful APIs",
        features: [
          "DAS (Digital Asset Standard) - NFTs, tokens, cNFTs",
          "Enhanced Transactions - Human-readable parsed transactions",
          "RPC Enhanced Methods - Priority fees, smart transactions",
          "Webhooks - Real-time event subscriptions",
        ],
        documentation: "https://docs.helius.dev",
        dashboard: "https://dashboard.helius.dev",
      };

    case "helius://transaction-types":
      return {
        description: "Supported transaction types for filtering",
        types: TRANSACTION_TYPES,
      };

    case "helius://sources":
      return {
        description: "Supported transaction sources (protocols/marketplaces)",
        sources: TRANSACTION_SOURCES,
      };

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Helius MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
