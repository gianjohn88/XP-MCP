/**
 * MCP Tool Definitions for Moonshot/Moonit
 */

export const TOOLS = [
  // ========== Token Info ==========
  {
    name: "moonshot_get_token",
    description: "Get token info including curve position and graduation status.",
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
    name: "moonshot_get_price",
    description: "Get current token price and market cap.",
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
    name: "moonshot_get_curve_position",
    description: "Get current position on the bonding curve.",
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

  // ========== Trading ==========
  {
    name: "moonshot_get_quote",
    description: "Get a quote for buying or selling tokens on the bonding curve.",
    inputSchema: {
      type: "object",
      properties: {
        tokenMint: {
          type: "string",
          description: "Token mint address",
        },
        amount: {
          type: "string",
          description: "Amount in smallest unit",
        },
        side: {
          type: "string",
          enum: ["buy", "sell"],
          description: "Trade side",
        },
        fixedSide: {
          type: "string",
          enum: ["in", "out"],
          description: "'in' for exact input, 'out' for exact output",
        },
      },
      required: ["tokenMint", "amount", "side", "fixedSide"],
    },
  },
  {
    name: "moonshot_buy",
    description: "Buy tokens on the bonding curve.",
    inputSchema: {
      type: "object",
      properties: {
        tokenMint: {
          type: "string",
          description: "Token mint address",
        },
        amount: {
          type: "string",
          description: "Amount (SOL if fixedSide='in', tokens if fixedSide='out')",
        },
        fixedSide: {
          type: "string",
          enum: ["in", "out"],
          description: "'in' for exact SOL, 'out' for exact tokens",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points (default: 500 = 5%)",
        },
      },
      required: ["tokenMint", "amount", "fixedSide"],
    },
  },
  {
    name: "moonshot_sell",
    description: "Sell tokens on the bonding curve.",
    inputSchema: {
      type: "object",
      properties: {
        tokenMint: {
          type: "string",
          description: "Token mint address",
        },
        amount: {
          type: "string",
          description: "Amount of tokens to sell",
        },
        fixedSide: {
          type: "string",
          enum: ["in", "out"],
          description: "'in' for exact tokens, 'out' for exact SOL",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points",
        },
      },
      required: ["tokenMint", "amount", "fixedSide"],
    },
  },

  // ========== Minting ==========
  {
    name: "moonshot_prepare_mint",
    description: "Prepare a transaction to mint a new token.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "Token name",
        },
        symbol: {
          type: "string",
          description: "Token symbol",
        },
        description: {
          type: "string",
          description: "Token description",
        },
        imageUri: {
          type: "string",
          description: "Token image URI",
        },
        curveType: {
          type: "string",
          enum: ["standard", "flat"],
          description: "Bonding curve type",
        },
        initialBuy: {
          type: "string",
          description: "Initial buy amount in lamports",
        },
        graduationDex: {
          type: "string",
          enum: ["raydium", "meteora"],
          description: "DEX for graduation",
        },
      },
      required: ["name", "symbol", "curveType"],
    },
  },
  {
    name: "moonshot_submit_mint",
    description: "Submit a signed mint transaction.",
    inputSchema: {
      type: "object",
      properties: {
        transaction: {
          type: "string",
          description: "Base64 encoded signed transaction",
        },
      },
      required: ["transaction"],
    },
  },

  // ========== Utility ==========
  {
    name: "moonshot_calculate_collateral",
    description: "Calculate SOL collateral needed for a token amount.",
    inputSchema: {
      type: "object",
      properties: {
        tokenMint: {
          type: "string",
          description: "Token mint address",
        },
        tokenAmount: {
          type: "string",
          description: "Token amount",
        },
      },
      required: ["tokenMint", "tokenAmount"],
    },
  },
  {
    name: "moonshot_health_check",
    description: "Check Moonshot API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
