/**
 * MCP Tool Definitions for DFlow Swap
 */

export const TOOLS = [
  // ========== Imperative Swap ==========
  {
    name: "dflow_get_quote",
    description: "Get an imperative swap quote with full route details from DFlow.",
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
          description: "Amount in smallest unit (e.g., 1000000000 for 1 SOL)",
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
          description: "Limit to specific DEXes",
        },
        excludeDexes: {
          type: "array",
          items: { type: "string" },
          description: "Exclude specific DEXes",
        },
      },
      required: ["inputMint", "outputMint", "amount"],
    },
  },
  {
    name: "dflow_get_swap_transaction",
    description: "Get a swap transaction to sign from a quote.",
    inputSchema: {
      type: "object",
      properties: {
        quoteResponse: {
          type: "object",
          description: "Quote response from dflow_get_quote",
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
          description: "Use dynamic compute unit limit",
        },
      },
      required: ["quoteResponse", "userPublicKey"],
    },
  },
  {
    name: "dflow_get_swap_instructions",
    description: "Get swap instructions for custom transaction building.",
    inputSchema: {
      type: "object",
      properties: {
        quoteResponse: {
          type: "object",
          description: "Quote response from dflow_get_quote",
        },
        userPublicKey: {
          type: "string",
          description: "User's wallet public key",
        },
      },
      required: ["quoteResponse", "userPublicKey"],
    },
  },

  // ========== Order API ==========
  {
    name: "dflow_get_order",
    description: "Get quote and optionally transaction in one call (unified order API).",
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
          description: "Amount in smallest unit",
        },
        slippageBps: {
          type: "number",
          description: "Slippage tolerance in basis points",
        },
        userPublicKey: {
          type: "string",
          description: "User's wallet (if provided, returns transaction)",
        },
        executionMode: {
          type: "string",
          enum: ["sync", "async"],
          description: "Execution mode (sync for immediate, async for large orders)",
        },
      },
      required: ["inputMint", "outputMint", "amount"],
    },
  },
  {
    name: "dflow_get_order_status",
    description: "Check status of an async order.",
    inputSchema: {
      type: "object",
      properties: {
        orderId: {
          type: "string",
          description: "Order ID from dflow_get_order",
        },
      },
      required: ["orderId"],
    },
  },

  // ========== Declarative Swap ==========
  {
    name: "dflow_submit_intent",
    description: "Submit a declarative swap intent for DFlow to execute.",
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
          description: "Input amount in smallest unit",
        },
        minOutputAmount: {
          type: "string",
          description: "Minimum acceptable output amount",
        },
        userPublicKey: {
          type: "string",
          description: "User's wallet public key",
        },
        expiresAt: {
          type: "number",
          description: "Unix timestamp for intent expiry",
        },
      },
      required: ["inputMint", "outputMint", "amount", "minOutputAmount", "userPublicKey"],
    },
  },
  {
    name: "dflow_get_intent_status",
    description: "Check status of a submitted intent.",
    inputSchema: {
      type: "object",
      properties: {
        intentId: {
          type: "string",
          description: "Intent ID from dflow_submit_intent",
        },
      },
      required: ["intentId"],
    },
  },

  // ========== Token & Venue ==========
  {
    name: "dflow_get_tokens",
    description: "Get list of all supported tokens on DFlow.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "dflow_get_venues",
    description: "Get list of available DEXes/venues on DFlow.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Utility ==========
  {
    name: "dflow_health_check",
    description: "Check DFlow API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
