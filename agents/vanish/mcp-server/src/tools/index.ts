/**
 * MCP Tool Definitions for Vanish
 */

export const TOOLS = [
  // ========== Deposits ==========
  {
    name: "vanish_get_deposit_address",
    description: "Get deposit address for a token to shield funds.",
    inputSchema: {
      type: "object",
      properties: {
        tokenAddress: {
          type: "string",
          description: "Token mint address to deposit",
        },
      },
      required: ["tokenAddress"],
    },
  },
  {
    name: "vanish_commit_deposit",
    description: "Commit a deposit after on-chain confirmation.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "timestamp", "signature"],
    },
  },

  // ========== Trading ==========
  {
    name: "vanish_get_one_time_wallet",
    description: "Get a one-time wallet for shielded trading.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "vanish_create_trade",
    description: "Create a shielded trade.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        sourceToken: {
          type: "string",
          description: "Input token mint",
        },
        targetToken: {
          type: "string",
          description: "Output token mint",
        },
        amount: {
          type: "string",
          description: "Input amount",
        },
        swapTransaction: {
          type: "string",
          description: "Base64 serialized swap transaction",
        },
        oneTimeWallet: {
          type: "string",
          description: "One-time wallet public key",
        },
        preferNonJito: {
          type: "boolean",
          description: "Prefer non-Jito routing (default: false)",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "sourceToken", "targetToken", "amount", "swapTransaction", "oneTimeWallet", "timestamp", "signature"],
    },
  },
  {
    name: "vanish_commit_trade",
    description: "Commit a trade after execution.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "timestamp", "signature"],
    },
  },

  // ========== Withdrawals ==========
  {
    name: "vanish_create_withdrawal",
    description: "Create a withdrawal from shielded balance.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        tokenAddress: {
          type: "string",
          description: "Token to withdraw",
        },
        amount: {
          type: "string",
          description: "Amount to withdraw",
        },
        destinationAddress: {
          type: "string",
          description: "Destination wallet address",
        },
        extraSol: {
          type: "string",
          description: "Extra SOL for ATA creation",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "tokenAddress", "amount", "destinationAddress", "timestamp", "signature"],
    },
  },
  {
    name: "vanish_commit_withdrawal",
    description: "Commit a withdrawal after processing.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "timestamp", "signature"],
    },
  },

  // ========== Account ==========
  {
    name: "vanish_get_balances",
    description: "Get shielded token balances.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "vanish_get_positions",
    description: "Get top token positions with P&L.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "timestamp", "signature"],
    },
  },
  {
    name: "vanish_get_trade_history",
    description: "Get trade transaction history.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User identifier",
        },
        page: {
          type: "number",
          description: "Page number",
        },
        limit: {
          type: "number",
          description: "Results per page",
        },
        timestamp: {
          type: "number",
          description: "Request timestamp",
        },
        signature: {
          type: "string",
          description: "User signature",
        },
      },
      required: ["user", "timestamp", "signature"],
    },
  },

  // ========== Utility ==========
  {
    name: "vanish_health_check",
    description: "Check Vanish API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
