/**
 * MCP Tool Definitions for Jupiter Swap
 */

export const TOOLS = [
  // ========== Quote & Swap ==========
  {
    name: "jupiter_get_quote",
    description: "Get a swap quote with the best route across all Solana DEXes.",
    inputSchema: {
      type: "object",
      properties: {
        inputMint: {
          type: "string",
          description: "Input token mint address (e.g., SOL: So11111111111111111111111111111111111111112)",
        },
        outputMint: {
          type: "string",
          description: "Output token mint address (e.g., USDC: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)",
        },
        amount: {
          type: "string",
          description: "Amount in smallest unit (e.g., 1000000000 for 1 SOL with 9 decimals)",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points (default: 50 = 0.5%)",
        },
        swapMode: {
          type: "string",
          enum: ["ExactIn", "ExactOut"],
          description: "Swap mode (default: ExactIn)",
        },
        onlyDirectRoutes: {
          type: "boolean",
          description: "Only use direct routes (no multi-hop)",
        },
        dexes: {
          type: "array",
          items: { type: "string" },
          description: "Limit to specific DEXes (e.g., ['Raydium', 'Orca'])",
        },
        excludeDexes: {
          type: "array",
          items: { type: "string" },
          description: "Exclude specific DEXes",
        },
        maxAccounts: {
          type: "number",
          description: "Max accounts in transaction (default: 64)",
        },
      },
      required: ["inputMint", "outputMint", "amount"],
    },
  },
  {
    name: "jupiter_get_swap_transaction",
    description: "Get a swap transaction to sign and send. Requires a quote first.",
    inputSchema: {
      type: "object",
      properties: {
        quoteResponse: {
          type: "object",
          description: "Quote response from jupiter_get_quote",
        },
        userPublicKey: {
          type: "string",
          description: "User's wallet public key",
        },
        wrapAndUnwrapSol: {
          type: "boolean",
          description: "Auto wrap/unwrap SOL (default: true)",
        },
        computeUnitPriceMicroLamports: {
          type: ["number", "string"],
          description: "Priority fee in microlamports, or 'auto'",
        },
        dynamicComputeUnitLimit: {
          type: "boolean",
          description: "Use dynamic compute unit limit (default: true)",
        },
        dynamicSlippage: {
          type: "object",
          properties: {
            minBps: { type: "number" },
            maxBps: { type: "number" },
          },
          description: "Dynamic slippage range",
        },
      },
      required: ["quoteResponse", "userPublicKey"],
    },
  },
  {
    name: "jupiter_get_swap_instructions",
    description: "Get swap instructions for custom transaction building.",
    inputSchema: {
      type: "object",
      properties: {
        quoteResponse: {
          type: "object",
          description: "Quote response from jupiter_get_quote",
        },
        userPublicKey: {
          type: "string",
          description: "User's wallet public key",
        },
        wrapAndUnwrapSol: {
          type: "boolean",
          description: "Auto wrap/unwrap SOL",
        },
      },
      required: ["quoteResponse", "userPublicKey"],
    },
  },

  // ========== Price API ==========
  {
    name: "jupiter_get_price",
    description: "Get the current price of a token in USD.",
    inputSchema: {
      type: "object",
      properties: {
        mint: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["mint"],
    },
  },
  {
    name: "jupiter_get_prices",
    description: "Get prices for multiple tokens in USD.",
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

  // ========== Token API ==========
  {
    name: "jupiter_get_token_list",
    description: "Get the list of tokens available on Jupiter.",
    inputSchema: {
      type: "object",
      properties: {
        mode: {
          type: "string",
          enum: ["strict", "all"],
          description: "Token list mode: 'strict' for verified only, 'all' for all tokens",
        },
      },
    },
  },
  {
    name: "jupiter_get_token",
    description: "Get information about a specific token.",
    inputSchema: {
      type: "object",
      properties: {
        mint: {
          type: "string",
          description: "Token mint address",
        },
      },
      required: ["mint"],
    },
  },
  {
    name: "jupiter_search_tokens",
    description: "Search for tokens by name or symbol.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query (token name, symbol, or address)",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "jupiter_get_tradable_mints",
    description: "Get list of all tradable token mint addresses.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Route Map ==========
  {
    name: "jupiter_get_indexed_route_map",
    description: "Get the indexed route map showing available trading pairs.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Utility ==========
  {
    name: "jupiter_health_check",
    description: "Check Jupiter API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
