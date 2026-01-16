/**
 * MCP Tool Definitions for Privacy Cash
 */

export const TOOLS = [
  // ========== SOL Operations ==========
  {
    name: "privacy_cash_deposit_sol",
    description: "Deposit SOL into the Privacy Cash privacy layer. Requires private key.",
    inputSchema: {
      type: "object",
      properties: {
        amount: {
          type: "number",
          description: "Amount of SOL to deposit (e.g., 1.5 for 1.5 SOL)",
        },
      },
      required: ["amount"],
    },
  },
  {
    name: "privacy_cash_withdraw_sol",
    description: "Withdraw SOL from the Privacy Cash privacy layer to any address. Requires private key.",
    inputSchema: {
      type: "object",
      properties: {
        amount: {
          type: "number",
          description: "Amount of SOL to withdraw",
        },
        recipient: {
          type: "string",
          description: "Destination wallet address (use different address for privacy)",
        },
      },
      required: ["amount", "recipient"],
    },
  },
  {
    name: "privacy_cash_get_private_balance_sol",
    description: "Get your private SOL balance in the Privacy Cash layer.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== SPL Token Operations ==========
  {
    name: "privacy_cash_deposit_spl",
    description: "Deposit SPL tokens (USDC, USDT) into the Privacy Cash privacy layer.",
    inputSchema: {
      type: "object",
      properties: {
        mint: {
          type: "string",
          description: "Token mint address (e.g., USDC: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)",
        },
        amount: {
          type: "number",
          description: "Amount of tokens to deposit (e.g., 100 for 100 USDC)",
        },
      },
      required: ["mint", "amount"],
    },
  },
  {
    name: "privacy_cash_withdraw_spl",
    description: "Withdraw SPL tokens from the Privacy Cash privacy layer.",
    inputSchema: {
      type: "object",
      properties: {
        mint: {
          type: "string",
          description: "Token mint address",
        },
        amount: {
          type: "number",
          description: "Amount of tokens to withdraw",
        },
        recipient: {
          type: "string",
          description: "Destination wallet address",
        },
      },
      required: ["mint", "amount", "recipient"],
    },
  },
  {
    name: "privacy_cash_get_private_balance_spl",
    description: "Get your private SPL token balance in the Privacy Cash layer.",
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

  // ========== Utility ==========
  {
    name: "privacy_cash_get_supported_tokens",
    description: "Get list of SPL tokens supported by Privacy Cash.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "privacy_cash_get_relayer_status",
    description: "Check the status of the Privacy Cash relayer network.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "privacy_cash_estimate_fees",
    description: "Estimate fees for a privacy transaction.",
    inputSchema: {
      type: "object",
      properties: {
        operation: {
          type: "string",
          enum: ["deposit", "withdraw"],
          description: "Type of operation",
        },
        amount: {
          type: "number",
          description: "Amount in SOL or token units",
        },
      },
      required: ["operation", "amount"],
    },
  },
  {
    name: "privacy_cash_health_check",
    description: "Check Privacy Cash service health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
