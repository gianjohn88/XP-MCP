/**
 * MCP Tool Definitions for Meteora DLMM
 */

export const TOOLS = [
  // ========== Protocol ==========
  {
    name: "meteora_get_protocol_metrics",
    description: "Get Meteora DLMM protocol-wide metrics (TVL, volume, fees).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Pairs ==========
  {
    name: "meteora_get_all_pairs",
    description: "Get all DLMM pairs on Meteora.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "meteora_get_pairs_by_group",
    description: "Get DLMM pairs grouped by category.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "meteora_get_pair",
    description: "Get details of a specific DLMM pair.",
    inputSchema: {
      type: "object",
      properties: {
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
      },
      required: ["pairAddress"],
    },
  },

  // ========== Analytics ==========
  {
    name: "meteora_get_pair_fee_history",
    description: "Get fee history for a DLMM pair.",
    inputSchema: {
      type: "object",
      properties: {
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
        days: {
          type: "number",
          description: "Number of days of history (default: 7)",
        },
      },
      required: ["pairAddress"],
    },
  },
  {
    name: "meteora_get_pair_volume",
    description: "Get volume history for a DLMM pair.",
    inputSchema: {
      type: "object",
      properties: {
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
        days: {
          type: "number",
          description: "Number of days of history (default: 7)",
        },
      },
      required: ["pairAddress"],
    },
  },
  {
    name: "meteora_get_pair_tvl",
    description: "Get TVL history for a DLMM pair.",
    inputSchema: {
      type: "object",
      properties: {
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
        days: {
          type: "number",
          description: "Number of days of history (default: 7)",
        },
      },
      required: ["pairAddress"],
    },
  },
  {
    name: "meteora_get_swap_history",
    description: "Get swap history for a DLMM pair.",
    inputSchema: {
      type: "object",
      properties: {
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
        limit: {
          type: "number",
          description: "Number of swaps to return (default: 100)",
        },
      },
      required: ["pairAddress"],
    },
  },

  // ========== Positions ==========
  {
    name: "meteora_get_position",
    description: "Get details of a liquidity position.",
    inputSchema: {
      type: "object",
      properties: {
        positionAddress: {
          type: "string",
          description: "Position address",
        },
      },
      required: ["positionAddress"],
    },
  },
  {
    name: "meteora_get_position_fees",
    description: "Get claimable fees for a position.",
    inputSchema: {
      type: "object",
      properties: {
        positionAddress: {
          type: "string",
          description: "Position address",
        },
      },
      required: ["positionAddress"],
    },
  },
  {
    name: "meteora_get_position_rewards",
    description: "Get claimable rewards for a position.",
    inputSchema: {
      type: "object",
      properties: {
        positionAddress: {
          type: "string",
          description: "Position address",
        },
      },
      required: ["positionAddress"],
    },
  },

  // ========== Wallet ==========
  {
    name: "meteora_get_wallet_earnings",
    description: "Get wallet earnings in a specific pair.",
    inputSchema: {
      type: "object",
      properties: {
        walletAddress: {
          type: "string",
          description: "Wallet address",
        },
        pairAddress: {
          type: "string",
          description: "Pair address",
        },
      },
      required: ["walletAddress", "pairAddress"],
    },
  },

  // ========== Utility ==========
  {
    name: "meteora_health_check",
    description: "Check Meteora API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
