/**
 * MCP Tool Definitions for Sol Incinerator
 */

export const TOOLS = [
  // ========== Status ==========
  {
    name: "incinerator_status",
    description: "Check Sol Incinerator API status (no auth required).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Burn ==========
  {
    name: "incinerator_burn",
    description: "Burn a token or NFT. WARNING: This is irreversible!",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        assetId: {
          type: "string",
          description: "Token mint or NFT asset ID to burn",
        },
        amount: {
          type: "string",
          description: "Amount to burn (for fungible tokens)",
        },
        closeAccount: {
          type: "boolean",
          description: "Close account after burn (default: true)",
        },
        priorityFee: {
          type: "number",
          description: "Priority fee in microlamports",
        },
      },
      required: ["userPublicKey", "assetId"],
    },
  },
  {
    name: "incinerator_burn_preview",
    description: "Preview burn operation to see estimated SOL reclaim.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        assetId: {
          type: "string",
          description: "Token mint or NFT asset ID",
        },
      },
      required: ["userPublicKey", "assetId"],
    },
  },
  {
    name: "incinerator_burn_instructions",
    description: "Get burn instructions for custom transaction building.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        assetId: {
          type: "string",
          description: "Token mint or NFT asset ID",
        },
        amount: {
          type: "string",
          description: "Amount to burn (for fungible tokens)",
        },
        closeAccount: {
          type: "boolean",
          description: "Close account after burn",
        },
      },
      required: ["userPublicKey", "assetId"],
    },
  },

  // ========== Close ==========
  {
    name: "incinerator_close",
    description: "Close an empty token account to reclaim SOL rent.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        tokenAccount: {
          type: "string",
          description: "Token account address to close",
        },
        priorityFee: {
          type: "number",
          description: "Priority fee in microlamports",
        },
      },
      required: ["userPublicKey", "tokenAccount"],
    },
  },
  {
    name: "incinerator_close_instructions",
    description: "Get close instructions for custom transaction building.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        tokenAccount: {
          type: "string",
          description: "Token account address to close",
        },
      },
      required: ["userPublicKey", "tokenAccount"],
    },
  },

  // ========== Batch ==========
  {
    name: "incinerator_batch_close_all",
    description: "Close all empty token accounts to reclaim SOL.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
        priorityFee: {
          type: "number",
          description: "Priority fee in microlamports",
        },
      },
      required: ["userPublicKey"],
    },
  },
  {
    name: "incinerator_batch_close_all_preview",
    description: "Preview batch close to see all empty accounts and potential SOL reclaim.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
      },
      required: ["userPublicKey"],
    },
  },
  {
    name: "incinerator_batch_close_all_instructions",
    description: "Get batch close instructions for custom transaction building.",
    inputSchema: {
      type: "object",
      properties: {
        userPublicKey: {
          type: "string",
          description: "User's wallet address",
        },
      },
      required: ["userPublicKey"],
    },
  },

  // ========== Utility ==========
  {
    name: "incinerator_health_check",
    description: "Check Sol Incinerator API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
