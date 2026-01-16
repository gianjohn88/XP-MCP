/**
 * MCP Tool Definitions for Solscan
 */

export const TOOLS = [
  // ========== Account APIs ==========
  {
    name: "solscan_account_detail",
    description: "Get account details including lamports, owner, type, and rent epoch.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Solana wallet or account address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_decoded",
    description: "Get decoded account data for program accounts.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Account address to decode",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_transfer",
    description: "Get token transfers for an account. Returns SOL and SPL token transfers.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        token: {
          type: "string",
          description: "Filter by token address",
        },
        flow: {
          type: "string",
          enum: ["in", "out"],
          description: "Filter by transfer direction",
        },
        page: {
          type: "number",
          description: "Page number (default: 1)",
        },
        page_size: {
          type: "number",
          description: "Items per page (default: 10, max: 100)",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_defi_activities",
    description: "Get DeFi activities for an account (swaps, LP adds/removes, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        platform: {
          type: "string",
          description: "Filter by platform (Raydium, Jupiter, Orca, etc.)",
        },
        activity_type: {
          type: "string",
          description: "Filter by activity type",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_balance_change",
    description: "Get balance change activities for an account.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        token: {
          type: "string",
          description: "Filter by token address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_transactions",
    description: "Get transactions for an account.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_portfolio",
    description: "Get full portfolio for an account including SOL balance, tokens, and DeFi positions.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        exclude_low_score_tokens: {
          type: "boolean",
          description: "Exclude spam/low reputation tokens (default: true)",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_token_accounts",
    description: "Get all token accounts owned by an address.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_stake",
    description: "Get staking information for an account.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_metadata",
    description: "Get metadata for an account.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Account address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_account_metadata_multi",
    description: "Get metadata for multiple accounts.",
    inputSchema: {
      type: "object",
      properties: {
        addresses: {
          type: "array",
          items: { type: "string" },
          description: "Array of account addresses",
        },
      },
      required: ["addresses"],
    },
  },

  // ========== Token APIs ==========
  {
    name: "solscan_token_transfer",
    description: "Get transfers for a specific token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_defi_activities",
    description: "Get DeFi activities for a token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
        platform: {
          type: "string",
          description: "Filter by platform",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_markets",
    description: "Get markets/pools for a token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_meta",
    description: "Get metadata for a token including price, market cap, holders, and social links.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_meta_multi",
    description: "Get metadata for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        addresses: {
          type: "array",
          items: { type: "string" },
          description: "Array of token mint addresses",
        },
      },
      required: ["addresses"],
    },
  },
  {
    name: "solscan_token_price",
    description: "Get current price for a token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_price_multi",
    description: "Get prices for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        addresses: {
          type: "array",
          items: { type: "string" },
          description: "Array of token mint addresses",
        },
      },
      required: ["addresses"],
    },
  },
  {
    name: "solscan_token_holders",
    description: "Get holders for a token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_list",
    description: "Get list of tokens sorted by market cap, volume, or holders.",
    inputSchema: {
      type: "object",
      properties: {
        sort_by: {
          type: "string",
          enum: ["market_cap", "volume", "holder", "price"],
          description: "Sort field",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_token_top",
    description: "Get top tokens by market cap.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_token_trending",
    description: "Get trending tokens.",
    inputSchema: {
      type: "object",
      properties: {
        time_range: {
          type: "string",
          enum: ["1h", "24h", "7d", "30d"],
          description: "Time range for trending calculation (default: 24h)",
        },
      },
    },
  },
  {
    name: "solscan_token_latest",
    description: "Get newly created tokens.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_token_historical_data",
    description: "Get historical price data for a token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Token mint address",
        },
        time_from: {
          type: "number",
          description: "Start timestamp (Unix)",
        },
        time_to: {
          type: "number",
          description: "End timestamp (Unix)",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "solscan_token_search",
    description: "Search for tokens by name or symbol.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query (name or symbol)",
        },
      },
      required: ["query"],
    },
  },

  // ========== NFT APIs ==========
  {
    name: "solscan_nft_new",
    description: "Get newly minted NFTs.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_nft_activities",
    description: "Get NFT activities (sales, listings, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        collection: {
          type: "string",
          description: "Filter by collection ID",
        },
        type: {
          type: "string",
          description: "Filter by activity type",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_nft_collection_lists",
    description: "Get NFT collections.",
    inputSchema: {
      type: "object",
      properties: {
        sort_by: {
          type: "string",
          enum: ["volume", "floor_price", "items"],
          description: "Sort field",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_nft_collection_items",
    description: "Get items in an NFT collection.",
    inputSchema: {
      type: "object",
      properties: {
        collection_id: {
          type: "string",
          description: "Collection ID",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["collection_id"],
    },
  },

  // ========== Transaction APIs ==========
  {
    name: "solscan_transaction_last",
    description: "Get the most recent transactions on Solana.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Number of transactions to return (default: 10)",
        },
      },
    },
  },
  {
    name: "solscan_transaction_detail",
    description: "Get detailed information about a transaction.",
    inputSchema: {
      type: "object",
      properties: {
        tx: {
          type: "string",
          description: "Transaction signature",
        },
      },
      required: ["tx"],
    },
  },
  {
    name: "solscan_transaction_detail_multi",
    description: "Get details for multiple transactions.",
    inputSchema: {
      type: "object",
      properties: {
        txs: {
          type: "array",
          items: { type: "string" },
          description: "Array of transaction signatures",
        },
      },
      required: ["txs"],
    },
  },
  {
    name: "solscan_transaction_decoded",
    description: "Get decoded transaction with parsed instructions.",
    inputSchema: {
      type: "object",
      properties: {
        tx: {
          type: "string",
          description: "Transaction signature",
        },
      },
      required: ["tx"],
    },
  },
  {
    name: "solscan_transaction_fees",
    description: "Get fee information for a transaction.",
    inputSchema: {
      type: "object",
      properties: {
        tx: {
          type: "string",
          description: "Transaction signature",
        },
      },
      required: ["tx"],
    },
  },

  // ========== Block APIs ==========
  {
    name: "solscan_block_last",
    description: "Get the most recent blocks.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Number of blocks to return (default: 10)",
        },
      },
    },
  },
  {
    name: "solscan_block_transactions",
    description: "Get transactions in a block.",
    inputSchema: {
      type: "object",
      properties: {
        block: {
          type: "number",
          description: "Block number",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["block"],
    },
  },
  {
    name: "solscan_block_detail",
    description: "Get details for a specific block.",
    inputSchema: {
      type: "object",
      properties: {
        block: {
          type: "number",
          description: "Block number",
        },
      },
      required: ["block"],
    },
  },

  // ========== Market APIs ==========
  {
    name: "solscan_market_listing",
    description: "Get market/pool listings.",
    inputSchema: {
      type: "object",
      properties: {
        program_id: {
          type: "string",
          description: "Filter by AMM program ID",
        },
        token: {
          type: "string",
          description: "Filter by token address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_market_info",
    description: "Get information about a specific market/pool.",
    inputSchema: {
      type: "object",
      properties: {
        pool_id: {
          type: "string",
          description: "Pool address",
        },
      },
      required: ["pool_id"],
    },
  },
  {
    name: "solscan_market_historical",
    description: "Get historical data for a market/pool.",
    inputSchema: {
      type: "object",
      properties: {
        pool_id: {
          type: "string",
          description: "Pool address",
        },
        time_from: {
          type: "number",
          description: "Start timestamp",
        },
        time_to: {
          type: "number",
          description: "End timestamp",
        },
      },
      required: ["pool_id"],
    },
  },

  // ========== Program APIs ==========
  {
    name: "solscan_program_list",
    description: "Get list of programs on Solana.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "number",
          description: "Page number",
        },
        page_size: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "solscan_program_popular",
    description: "Get popular programs/platforms.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "solscan_program_analytics",
    description: "Get analytics for a specific program.",
    inputSchema: {
      type: "object",
      properties: {
        program_id: {
          type: "string",
          description: "Program ID",
        },
      },
      required: ["program_id"],
    },
  },

  // ========== Utility ==========
  {
    name: "solscan_monitor_usage",
    description: "Get API usage statistics for your account.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "solscan_chain_info",
    description: "Get current Solana chain information (block height, epoch, etc.).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "solscan_health_check",
    description: "Check Solscan API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Public API (No Auth Required) ==========
  // These tools use the free public API: https://public-api.solscan.io
  // Rate limit: 150 requests / 30 seconds, 100k requests / day
  {
    name: "solscan_public_block_last",
    description: "[PUBLIC API - No auth] Get last N blocks from Solana.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Number of blocks to return (default: 10)",
        },
      },
    },
  },
  {
    name: "solscan_public_block_detail",
    description: "[PUBLIC API - No auth] Get block details by slot number.",
    inputSchema: {
      type: "object",
      properties: {
        block: {
          type: "number",
          description: "Block slot number",
        },
      },
      required: ["block"],
    },
  },
  {
    name: "solscan_public_transaction_last",
    description: "[PUBLIC API - No auth] Get last N transactions.",
    inputSchema: {
      type: "object",
      properties: {
        limit: {
          type: "number",
          description: "Number of transactions to return (default: 10)",
        },
      },
    },
  },
  {
    name: "solscan_public_transaction_detail",
    description: "[PUBLIC API - No auth] Get transaction details by signature.",
    inputSchema: {
      type: "object",
      properties: {
        signature: {
          type: "string",
          description: "Transaction signature",
        },
      },
      required: ["signature"],
    },
  },
  {
    name: "solscan_public_account_info",
    description: "[PUBLIC API - No auth] Get basic account information.",
    inputSchema: {
      type: "object",
      properties: {
        account: {
          type: "string",
          description: "Account address",
        },
      },
      required: ["account"],
    },
  },
  {
    name: "solscan_public_account_tokens",
    description: "[PUBLIC API - No auth] Get token accounts for a wallet.",
    inputSchema: {
      type: "object",
      properties: {
        account: {
          type: "string",
          description: "Wallet address",
        },
      },
      required: ["account"],
    },
  },
  {
    name: "solscan_public_account_transactions",
    description: "[PUBLIC API - No auth] Get transactions for an account.",
    inputSchema: {
      type: "object",
      properties: {
        account: {
          type: "string",
          description: "Account address",
        },
        limit: {
          type: "number",
          description: "Number of transactions to return",
        },
      },
      required: ["account"],
    },
  },
  {
    name: "solscan_public_account_spl_transfers",
    description: "[PUBLIC API - No auth] Get SPL token transfers for an account.",
    inputSchema: {
      type: "object",
      properties: {
        account: {
          type: "string",
          description: "Account address",
        },
        limit: {
          type: "number",
          description: "Number of transfers to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
      },
      required: ["account"],
    },
  },
  {
    name: "solscan_public_account_sol_transfers",
    description: "[PUBLIC API - No auth] Get SOL transfers for an account.",
    inputSchema: {
      type: "object",
      properties: {
        account: {
          type: "string",
          description: "Account address",
        },
        limit: {
          type: "number",
          description: "Number of transfers to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
      },
      required: ["account"],
    },
  },
  {
    name: "solscan_public_token_holders",
    description: "[PUBLIC API - No auth] Get token holders.",
    inputSchema: {
      type: "object",
      properties: {
        tokenAddress: {
          type: "string",
          description: "Token mint address",
        },
        limit: {
          type: "number",
          description: "Number of holders to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
      },
      required: ["tokenAddress"],
    },
  },
  {
    name: "solscan_public_token_meta",
    description: "[PUBLIC API - No auth] Get token metadata.",
    inputSchema: {
      type: "object",
      properties: {
        tokenAddress: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["tokenAddress"],
    },
  },
  {
    name: "solscan_public_market_token",
    description: "[PUBLIC API - No auth] Get market info for a token.",
    inputSchema: {
      type: "object",
      properties: {
        tokenAddress: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["tokenAddress"],
    },
  },
  {
    name: "solscan_public_chain_info",
    description: "[PUBLIC API - No auth] Get Solana chain statistics.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
