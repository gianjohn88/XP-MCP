/**
 * MCP Tool Definitions for Helius
 */

export const TOOLS = [
  // ========== DAS (Digital Asset Standard) APIs ==========
  {
    name: "helius_get_asset",
    description: "Get a single digital asset (NFT, token, cNFT) by its ID/mint address.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "Asset ID (mint address)",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "helius_get_asset_batch",
    description: "Get multiple digital assets by their IDs in a single request.",
    inputSchema: {
      type: "object",
      properties: {
        ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of asset IDs (mint addresses)",
        },
      },
      required: ["ids"],
    },
  },
  {
    name: "helius_get_assets_by_owner",
    description: "Get all digital assets (NFTs, tokens, cNFTs) owned by an address.",
    inputSchema: {
      type: "object",
      properties: {
        ownerAddress: {
          type: "string",
          description: "Wallet address to get assets for",
        },
        page: {
          type: "number",
          description: "Page number (default: 1)",
        },
        limit: {
          type: "number",
          description: "Items per page (default: 100, max: 1000)",
        },
        showFungible: {
          type: "boolean",
          description: "Include fungible tokens (default: false)",
        },
        showNativeBalance: {
          type: "boolean",
          description: "Include SOL balance (default: false)",
        },
      },
      required: ["ownerAddress"],
    },
  },
  {
    name: "helius_get_assets_by_creator",
    description: "Get all digital assets created by an address.",
    inputSchema: {
      type: "object",
      properties: {
        creatorAddress: {
          type: "string",
          description: "Creator address",
        },
        onlyVerified: {
          type: "boolean",
          description: "Only return verified creator assets (default: false)",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["creatorAddress"],
    },
  },
  {
    name: "helius_get_assets_by_authority",
    description: "Get all digital assets by update authority.",
    inputSchema: {
      type: "object",
      properties: {
        authorityAddress: {
          type: "string",
          description: "Authority address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["authorityAddress"],
    },
  },
  {
    name: "helius_get_assets_by_group",
    description: "Get all digital assets in a collection or group.",
    inputSchema: {
      type: "object",
      properties: {
        groupKey: {
          type: "string",
          description: "Group key (usually 'collection')",
        },
        groupValue: {
          type: "string",
          description: "Group value (collection address)",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["groupKey", "groupValue"],
    },
  },
  {
    name: "helius_search_assets",
    description: "Search digital assets with various filters.",
    inputSchema: {
      type: "object",
      properties: {
        ownerAddress: {
          type: "string",
          description: "Filter by owner",
        },
        creatorAddress: {
          type: "string",
          description: "Filter by creator",
        },
        creatorVerified: {
          type: "boolean",
          description: "Filter by verified creator",
        },
        compressed: {
          type: "boolean",
          description: "Filter by compressed NFTs only",
        },
        burnt: {
          type: "boolean",
          description: "Filter by burnt status",
        },
        frozen: {
          type: "boolean",
          description: "Filter by frozen status",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "helius_get_asset_proof",
    description: "Get merkle proof for a compressed NFT (cNFT).",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "cNFT asset ID",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "helius_get_asset_proof_batch",
    description: "Get merkle proofs for multiple compressed NFTs.",
    inputSchema: {
      type: "object",
      properties: {
        ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of cNFT asset IDs",
        },
      },
      required: ["ids"],
    },
  },
  {
    name: "helius_get_signatures_for_asset",
    description: "Get transaction signatures for a digital asset.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "Asset ID",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "helius_get_token_accounts",
    description: "Get token accounts for an owner or mint.",
    inputSchema: {
      type: "object",
      properties: {
        owner: {
          type: "string",
          description: "Owner address",
        },
        mint: {
          type: "string",
          description: "Token mint address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
    },
  },
  {
    name: "helius_get_nft_editions",
    description: "Get editions for an NFT master edition.",
    inputSchema: {
      type: "object",
      properties: {
        mint: {
          type: "string",
          description: "Master edition mint address",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Items per page",
        },
      },
      required: ["mint"],
    },
  },

  // ========== Enhanced Transactions APIs ==========
  {
    name: "helius_parse_transactions",
    description: "Parse transaction signatures into human-readable format with type, source, transfers, and description.",
    inputSchema: {
      type: "object",
      properties: {
        signatures: {
          type: "array",
          items: { type: "string" },
          description: "Array of transaction signatures to parse",
        },
      },
      required: ["signatures"],
    },
  },
  {
    name: "helius_get_parsed_transaction_history",
    description: "Get parsed transaction history for an address with human-readable details.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        type: {
          type: "string",
          description: "Filter by transaction type (SWAP, NFT_SALE, TRANSFER, etc.)",
        },
        source: {
          type: "string",
          description: "Filter by source (JUPITER, MAGIC_EDEN, TENSOR, etc.)",
        },
        before: {
          type: "string",
          description: "Signature to paginate before",
        },
        until: {
          type: "string",
          description: "Signature to paginate until",
        },
        limit: {
          type: "number",
          description: "Number of transactions (default: 100, max: 1000)",
        },
      },
      required: ["address"],
    },
  },

  // ========== RPC Enhanced Methods ==========
  {
    name: "helius_get_priority_fee_estimate",
    description: "Get priority fee estimate for a transaction.",
    inputSchema: {
      type: "object",
      properties: {
        accountKeys: {
          type: "array",
          items: { type: "string" },
          description: "Account keys involved in the transaction",
        },
        priorityLevel: {
          type: "string",
          enum: ["Min", "Low", "Medium", "High", "VeryHigh", "UnsafeMax"],
          description: "Priority level (default: Medium)",
        },
        includeAllPriorityFeeLevels: {
          type: "boolean",
          description: "Include all priority fee levels in response",
        },
      },
    },
  },
  {
    name: "helius_get_transactions_for_address",
    description: "Get full transaction history for an address with filters.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        limit: {
          type: "number",
          description: "Number of transactions",
        },
        before: {
          type: "string",
          description: "Signature to paginate before",
        },
        until: {
          type: "string",
          description: "Signature to paginate until",
        },
      },
      required: ["address"],
    },
  },

  // ========== Webhook APIs ==========
  {
    name: "helius_get_all_webhooks",
    description: "Get all webhooks for your account.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "helius_get_webhook",
    description: "Get a specific webhook by ID.",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: {
          type: "string",
          description: "Webhook ID",
        },
      },
      required: ["webhookId"],
    },
  },
  {
    name: "helius_create_webhook",
    description: "Create a new webhook subscription.",
    inputSchema: {
      type: "object",
      properties: {
        webhookURL: {
          type: "string",
          description: "URL to receive webhook events",
        },
        transactionTypes: {
          type: "array",
          items: { type: "string" },
          description: "Transaction types to subscribe to (NFT_SALE, SWAP, TRANSFER, etc.)",
        },
        accountAddresses: {
          type: "array",
          items: { type: "string" },
          description: "Addresses to monitor",
        },
        webhookType: {
          type: "string",
          enum: ["enhanced", "raw", "discord"],
          description: "Webhook type (default: enhanced)",
        },
        authHeader: {
          type: "string",
          description: "Optional auth header for webhook requests",
        },
      },
      required: ["webhookURL", "transactionTypes", "accountAddresses"],
    },
  },
  {
    name: "helius_edit_webhook",
    description: "Update an existing webhook.",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: {
          type: "string",
          description: "Webhook ID to update",
        },
        webhookURL: {
          type: "string",
          description: "New webhook URL",
        },
        transactionTypes: {
          type: "array",
          items: { type: "string" },
          description: "New transaction types",
        },
        accountAddresses: {
          type: "array",
          items: { type: "string" },
          description: "New addresses to monitor",
        },
        webhookType: {
          type: "string",
          enum: ["enhanced", "raw", "discord"],
          description: "New webhook type",
        },
      },
      required: ["webhookId"],
    },
  },
  {
    name: "helius_delete_webhook",
    description: "Delete a webhook.",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: {
          type: "string",
          description: "Webhook ID to delete",
        },
      },
      required: ["webhookId"],
    },
  },
  {
    name: "helius_append_addresses_to_webhook",
    description: "Add addresses to an existing webhook.",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: {
          type: "string",
          description: "Webhook ID",
        },
        addresses: {
          type: "array",
          items: { type: "string" },
          description: "Addresses to add",
        },
      },
      required: ["webhookId", "addresses"],
    },
  },
  {
    name: "helius_remove_addresses_from_webhook",
    description: "Remove addresses from an existing webhook.",
    inputSchema: {
      type: "object",
      properties: {
        webhookId: {
          type: "string",
          description: "Webhook ID",
        },
        addresses: {
          type: "array",
          items: { type: "string" },
          description: "Addresses to remove",
        },
      },
      required: ["webhookId", "addresses"],
    },
  },

  // ========== Name Service ==========
  {
    name: "helius_get_names",
    description: "Get domain names (SNS, Bonfida) for an address.",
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

  // ========== Balances ==========
  {
    name: "helius_get_balances",
    description: "Get SOL and token balances for an address.",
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

  // ========== Utility ==========
  {
    name: "helius_health_check",
    description: "Check Helius API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
