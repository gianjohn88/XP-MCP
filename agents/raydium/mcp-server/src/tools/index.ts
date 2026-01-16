/**
 * MCP Tool Definitions for Raydium
 */

export const TOOLS = [
  // ========== Trade/Swap ==========
  {
    name: "raydium_swap_quote_in",
    description: "Get a swap quote for exact input amount on Raydium.",
    inputSchema: {
      type: "object",
      properties: {
        inputMint: {
          type: "string",
          description: "Input token mint address",
        },
        outputMint: {
          type: "string",
          description: "Output token mint address",
        },
        amount: {
          type: "string",
          description: "Input amount in smallest unit (e.g., 1000000000 for 1 SOL)",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points (e.g., 100 = 1%)",
        },
        txVersion: {
          type: "string",
          enum: ["V0", "LEGACY"],
          description: "Transaction version (default: V0)",
        },
      },
      required: ["inputMint", "outputMint", "amount", "slippageBps"],
    },
  },
  {
    name: "raydium_swap_quote_out",
    description: "Get a swap quote for exact output amount on Raydium.",
    inputSchema: {
      type: "object",
      properties: {
        inputMint: {
          type: "string",
          description: "Input token mint address",
        },
        outputMint: {
          type: "string",
          description: "Output token mint address",
        },
        amount: {
          type: "string",
          description: "Desired output amount in smallest unit",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points",
        },
        txVersion: {
          type: "string",
          enum: ["V0", "LEGACY"],
          description: "Transaction version (default: V0)",
        },
      },
      required: ["inputMint", "outputMint", "amount", "slippageBps"],
    },
  },
  {
    name: "raydium_swap_transaction",
    description: "Build a swap transaction from a quote.",
    inputSchema: {
      type: "object",
      properties: {
        swapResponse: {
          type: "object",
          description: "Quote response from raydium_swap_quote_in or raydium_swap_quote_out",
        },
        wallet: {
          type: "string",
          description: "User's wallet public key",
        },
        computeUnitPriceMicroLamports: {
          type: "string",
          description: "Priority fee in microlamports",
        },
        txVersion: {
          type: "string",
          enum: ["V0", "LEGACY"],
          description: "Transaction version",
        },
        wrapSol: {
          type: "boolean",
          description: "Wrap SOL to wSOL (default: true)",
        },
        unwrapSol: {
          type: "boolean",
          description: "Unwrap wSOL to SOL (default: true)",
        },
      },
      required: ["swapResponse", "wallet", "computeUnitPriceMicroLamports"],
    },
  },
  {
    name: "raydium_get_priority_fee",
    description: "Get recommended priority fees for transactions.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Pools ==========
  {
    name: "raydium_get_pools",
    description: "Get list of all Raydium pools.",
    inputSchema: {
      type: "object",
      properties: {
        poolType: {
          type: "string",
          enum: ["all", "standard", "concentrated", "cpmm"],
          description: "Pool type filter",
        },
        poolSortField: {
          type: "string",
          enum: ["default", "liquidity", "volume24h", "fee24h", "apr24h"],
          description: "Sort field",
        },
        sortType: {
          type: "string",
          enum: ["asc", "desc"],
          description: "Sort direction",
        },
        pageSize: {
          type: "number",
          description: "Results per page (max 1000)",
        },
        page: {
          type: "number",
          description: "Page number",
        },
      },
    },
  },
  {
    name: "raydium_get_pool_by_id",
    description: "Get pool details by pool ID.",
    inputSchema: {
      type: "object",
      properties: {
        poolId: {
          type: "string",
          description: "Pool address/ID",
        },
      },
      required: ["poolId"],
    },
  },
  {
    name: "raydium_get_pool_by_mints",
    description: "Find pools by token pair.",
    inputSchema: {
      type: "object",
      properties: {
        mint1: {
          type: "string",
          description: "First token mint address",
        },
        mint2: {
          type: "string",
          description: "Second token mint address",
        },
        poolType: {
          type: "string",
          enum: ["all", "standard", "concentrated", "cpmm"],
          description: "Pool type filter",
        },
      },
      required: ["mint1", "mint2"],
    },
  },
  {
    name: "raydium_get_clmm_pools",
    description: "Get concentrated liquidity (CLMM) pools.",
    inputSchema: {
      type: "object",
      properties: {
        poolSortField: {
          type: "string",
          enum: ["default", "liquidity", "volume24h", "fee24h", "apr24h"],
          description: "Sort field",
        },
        sortType: {
          type: "string",
          enum: ["asc", "desc"],
          description: "Sort direction",
        },
        pageSize: {
          type: "number",
          description: "Results per page",
        },
        page: {
          type: "number",
          description: "Page number",
        },
      },
    },
  },
  {
    name: "raydium_get_amm_pools",
    description: "Get AMM v4 (standard) pools.",
    inputSchema: {
      type: "object",
      properties: {
        poolSortField: {
          type: "string",
          enum: ["default", "liquidity", "volume24h", "fee24h", "apr24h"],
          description: "Sort field",
        },
        sortType: {
          type: "string",
          enum: ["asc", "desc"],
          description: "Sort direction",
        },
        pageSize: {
          type: "number",
          description: "Results per page",
        },
        page: {
          type: "number",
          description: "Page number",
        },
      },
    },
  },
  {
    name: "raydium_get_cpmm_pools",
    description: "Get CPMM (constant product) pools.",
    inputSchema: {
      type: "object",
      properties: {
        poolSortField: {
          type: "string",
          enum: ["default", "liquidity", "volume24h", "fee24h", "apr24h"],
          description: "Sort field",
        },
        sortType: {
          type: "string",
          enum: ["asc", "desc"],
          description: "Sort direction",
        },
        pageSize: {
          type: "number",
          description: "Results per page",
        },
        page: {
          type: "number",
          description: "Page number",
        },
      },
    },
  },

  // ========== Tokens ==========
  {
    name: "raydium_get_token_list",
    description: "Get list of all tokens on Raydium.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "raydium_get_token_info",
    description: "Get token metadata by mint addresses.",
    inputSchema: {
      type: "object",
      properties: {
        mints: {
          type: "array",
          items: { type: "string" },
          description: "Array of token mint addresses",
        },
      },
      required: ["mints"],
    },
  },
  {
    name: "raydium_get_token_price",
    description: "Get token prices by mint addresses.",
    inputSchema: {
      type: "object",
      properties: {
        mints: {
          type: "array",
          items: { type: "string" },
          description: "Array of token mint addresses",
        },
      },
      required: ["mints"],
    },
  },

  // ========== Utility ==========
  {
    name: "raydium_health_check",
    description: "Check Raydium API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
