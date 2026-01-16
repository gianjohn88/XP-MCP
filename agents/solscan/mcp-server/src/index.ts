#!/usr/bin/env node
/**
 * Solscan MCP Server
 * 
 * Complete API coverage for Solscan's Solana blockchain explorer.
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { SolscanClient, SolscanPublicClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

// ============ Configuration ============

const apiKey = process.env.SOLSCAN_API_KEY;

if (!apiKey) {
  console.error("Warning: SOLSCAN_API_KEY not set. Pro API endpoints will not work.");
  console.error("Public API endpoints (solscan_public_*) are still available without auth.");
}

// ============ Initialize Clients ============

const client = new SolscanClient(apiKey);
const publicClient = new SolscanPublicClient();

// ============ MCP Server ============

const server = new Server(
  {
    name: "solscan-mcp",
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
    // ========== Account APIs ==========
    case "solscan_account_detail":
      return client.getAccountDetail(args.address as string);

    case "solscan_account_decoded":
      return client.getAccountDecoded(args.address as string);

    case "solscan_account_transfer":
      return client.getAccountTransfer(args.address as string, {
        token: args.token as string,
        flow: args.flow as "in" | "out",
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_account_defi_activities":
      return client.getAccountDefiActivities(args.address as string, {
        platform: args.platform as string,
        activity_type: args.activity_type as string,
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_account_balance_change":
      return client.getAccountBalanceChange(args.address as string, {
        token: args.token as string,
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_account_transactions":
      return client.getAccountTransactions(args.address as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_account_portfolio":
      return client.getAccountPortfolio(
        args.address as string,
        args.exclude_low_score_tokens as boolean ?? true
      );

    case "solscan_account_token_accounts":
      return client.getAccountTokenAccounts(args.address as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_account_stake":
      return client.getAccountStake(args.address as string);

    case "solscan_account_metadata":
      return client.getAccountMetadata(args.address as string);

    case "solscan_account_metadata_multi":
      return client.getAccountMetadataMulti(args.addresses as string[]);

    // ========== Token APIs ==========
    case "solscan_token_transfer":
      return client.getTokenTransfer(args.address as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_defi_activities":
      return client.getTokenDefiActivities(args.address as string, {
        platform: args.platform as string,
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_markets":
      return client.getTokenMarkets(args.address as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_meta":
      return client.getTokenMeta(args.address as string);

    case "solscan_token_meta_multi":
      return client.getTokenMetaMulti(args.addresses as string[]);

    case "solscan_token_price":
      return client.getTokenPrice(args.address as string);

    case "solscan_token_price_multi":
      return client.getTokenPriceMulti(args.addresses as string[]);

    case "solscan_token_holders":
      return client.getTokenHolders(args.address as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_list":
      return client.getTokenList({
        sort_by: args.sort_by as "market_cap" | "volume" | "holder" | "price",
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_top":
      return client.getTokenTop({
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_trending":
      return client.getTokenTrending(
        args.time_range as "1h" | "24h" | "7d" | "30d"
      );

    case "solscan_token_latest":
      return client.getTokenLatest({
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_token_historical_data":
      return client.getTokenHistoricalData(args.address as string, {
        time_from: args.time_from as number,
        time_to: args.time_to as number,
      });

    case "solscan_token_search":
      return client.searchToken(args.query as string);

    // ========== NFT APIs ==========
    case "solscan_nft_new":
      return client.getNFTNew({
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_nft_activities":
      return client.getNFTActivities({
        collection: args.collection as string,
        type: args.type as string,
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_nft_collection_lists":
      return client.getNFTCollectionLists({
        sort_by: args.sort_by as "volume" | "floor_price" | "items",
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_nft_collection_items":
      return client.getNFTCollectionItems(args.collection_id as string, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    // ========== Transaction APIs ==========
    case "solscan_transaction_last":
      return client.getTransactionLast(args.limit as number);

    case "solscan_transaction_detail":
      return client.getTransactionDetail(args.tx as string);

    case "solscan_transaction_detail_multi":
      return client.getTransactionDetailMulti(args.txs as string[]);

    case "solscan_transaction_decoded":
      return client.getTransactionDecoded(args.tx as string);

    case "solscan_transaction_fees":
      return client.getTransactionFees(args.tx as string);

    // ========== Block APIs ==========
    case "solscan_block_last":
      return client.getBlockLast(args.limit as number);

    case "solscan_block_transactions":
      return client.getBlockTransactions(args.block as number, {
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_block_detail":
      return client.getBlockDetail(args.block as number);

    // ========== Market APIs ==========
    case "solscan_market_listing":
      return client.getMarketListing({
        program_id: args.program_id as string,
        token: args.token as string,
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_market_info":
      return client.getMarketInfo(args.pool_id as string);

    case "solscan_market_historical":
      return client.getMarketHistorical(args.pool_id as string, {
        time_from: args.time_from as number,
        time_to: args.time_to as number,
      });

    // ========== Program APIs ==========
    case "solscan_program_list":
      return client.getProgramList({
        page: args.page as number,
        page_size: args.page_size as number,
      });

    case "solscan_program_popular":
      return client.getProgramPopular();

    case "solscan_program_analytics":
      return client.getProgramAnalytics(args.program_id as string);

    // ========== Utility ==========
    case "solscan_monitor_usage":
      return client.getMonitorUsage();

    case "solscan_chain_info":
      return client.getChainInfo();

    case "solscan_health_check":
      return client.healthCheck();

    // ========== Public API (No Auth Required) ==========
    case "solscan_public_block_last":
      return publicClient.getBlockLast(args.limit as number);

    case "solscan_public_block_detail":
      return publicClient.getBlockDetail(args.block as number);

    case "solscan_public_transaction_last":
      return publicClient.getTransactionLast(args.limit as number);

    case "solscan_public_transaction_detail":
      return publicClient.getTransactionDetail(args.signature as string);

    case "solscan_public_account_info":
      return publicClient.getAccountInfo(args.account as string);

    case "solscan_public_account_tokens":
      return publicClient.getAccountTokens(args.account as string);

    case "solscan_public_account_transactions":
      return publicClient.getAccountTransactions(args.account as string, {
        limit: args.limit as number,
      });

    case "solscan_public_account_spl_transfers":
      return publicClient.getAccountSplTransfers(args.account as string, {
        limit: args.limit as number,
        offset: args.offset as number,
      });

    case "solscan_public_account_sol_transfers":
      return publicClient.getAccountSolTransfers(args.account as string, {
        limit: args.limit as number,
        offset: args.offset as number,
      });

    case "solscan_public_token_holders":
      return publicClient.getTokenHolders(args.tokenAddress as string, {
        limit: args.limit as number,
        offset: args.offset as number,
      });

    case "solscan_public_token_meta":
      return publicClient.getTokenMeta(args.tokenAddress as string);

    case "solscan_public_market_token":
      return publicClient.getMarketToken(args.tokenAddress as string);

    case "solscan_public_chain_info":
      return publicClient.getChainInfo();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "solscan://tokens/top":
      return client.getTokenTop({ page_size: 20 });

    case "solscan://tokens/trending":
      return client.getTokenTrending("24h");

    case "solscan://nft/collections":
      return client.getNFTCollectionLists({ page_size: 20 });

    case "solscan://programs/popular":
      return client.getProgramPopular();

    case "solscan://chain/info":
      return client.getChainInfo();

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Solscan MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
