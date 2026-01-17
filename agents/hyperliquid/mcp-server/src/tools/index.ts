/**
 * MCP Tool Definitions for Hyperliquid
 */

export const TOOLS = [
  // ========== Market Data ==========
  {
    name: "hyperliquid_get_meta",
    description: "Get exchange metadata including all available assets.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "hyperliquid_get_all_mids",
    description: "Get mid prices for all assets.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "hyperliquid_get_l2_book",
    description: "Get L2 order book for an asset.",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol (e.g., BTC, ETH)",
        },
      },
      required: ["coin"],
    },
  },
  {
    name: "hyperliquid_get_candles",
    description: "Get candlestick data for an asset.",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol",
        },
        interval: {
          type: "string",
          enum: ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "6h", "12h", "1d", "3d", "1w", "1M"],
          description: "Candle interval",
        },
        startTime: {
          type: "number",
          description: "Start time in milliseconds",
        },
        endTime: {
          type: "number",
          description: "End time in milliseconds (optional)",
        },
      },
      required: ["coin", "interval", "startTime"],
    },
  },
  {
    name: "hyperliquid_get_funding_history",
    description: "Get funding rate history for an asset.",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol",
        },
        startTime: {
          type: "number",
          description: "Start time in milliseconds",
        },
        endTime: {
          type: "number",
          description: "End time in milliseconds (optional)",
        },
      },
      required: ["coin", "startTime"],
    },
  },

  // ========== Account ==========
  {
    name: "hyperliquid_get_user_state",
    description: "Get user account state including positions and balances.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User wallet address",
        },
      },
      required: ["user"],
    },
  },
  {
    name: "hyperliquid_get_open_orders",
    description: "Get user's open orders.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User wallet address",
        },
      },
      required: ["user"],
    },
  },
  {
    name: "hyperliquid_get_user_fills",
    description: "Get user's trade history.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User wallet address",
        },
      },
      required: ["user"],
    },
  },
  {
    name: "hyperliquid_get_user_funding",
    description: "Get user's funding payments.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User wallet address",
        },
        startTime: {
          type: "number",
          description: "Start time in milliseconds",
        },
        endTime: {
          type: "number",
          description: "End time in milliseconds (optional)",
        },
      },
      required: ["user", "startTime"],
    },
  },
  {
    name: "hyperliquid_get_user_rate_limit",
    description: "Get user's rate limit status.",
    inputSchema: {
      type: "object",
      properties: {
        user: {
          type: "string",
          description: "User wallet address",
        },
      },
      required: ["user"],
    },
  },

  // ========== Trading ==========
  {
    name: "hyperliquid_place_order",
    description: "Place a new order (requires wallet signature).",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol",
        },
        isBuy: {
          type: "boolean",
          description: "True for buy, false for sell",
        },
        sz: {
          type: "string",
          description: "Order size",
        },
        limitPx: {
          type: "string",
          description: "Limit price",
        },
        orderType: {
          type: "object",
          description: "Order type configuration",
        },
        reduceOnly: {
          type: "boolean",
          description: "Reduce only order",
        },
        cloid: {
          type: "string",
          description: "Client order ID (optional)",
        },
      },
      required: ["coin", "isBuy", "sz", "limitPx", "orderType", "reduceOnly"],
    },
  },
  {
    name: "hyperliquid_cancel_order",
    description: "Cancel an order (requires wallet signature).",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol",
        },
        oid: {
          type: "number",
          description: "Order ID to cancel",
        },
      },
      required: ["coin", "oid"],
    },
  },
  {
    name: "hyperliquid_update_leverage",
    description: "Update leverage for an asset (requires wallet signature).",
    inputSchema: {
      type: "object",
      properties: {
        coin: {
          type: "string",
          description: "Asset symbol",
        },
        leverage: {
          type: "number",
          description: "New leverage value",
        },
        isCross: {
          type: "boolean",
          description: "True for cross margin, false for isolated",
        },
      },
      required: ["coin", "leverage", "isCross"],
    },
  },

  // ========== Utility ==========
  {
    name: "hyperliquid_health_check",
    description: "Check Hyperliquid API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
