/**
 * MCP Tool Definitions for Coinbase Exchange
 */

export const TOOLS = [
  // ========== Market Data ==========
  {
    name: "coinbase_get_products",
    description: "Get all available trading pairs.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coinbase_get_product",
    description: "Get details for a single trading pair.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
      },
      required: ["product_id"],
    },
  },
  {
    name: "coinbase_get_product_book",
    description: "Get order book for a product.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
        level: {
          type: "number",
          description: "Book level: 1=best, 2=top 50, 3=full",
        },
      },
      required: ["product_id"],
    },
  },
  {
    name: "coinbase_get_product_ticker",
    description: "Get ticker for a product.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
      },
      required: ["product_id"],
    },
  },
  {
    name: "coinbase_get_product_trades",
    description: "Get recent trades for a product.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
        limit: {
          type: "number",
          description: "Number of trades (default: 100)",
        },
      },
      required: ["product_id"],
    },
  },
  {
    name: "coinbase_get_product_candles",
    description: "Get candlestick data for a product.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
        granularity: {
          type: "number",
          enum: [60, 300, 900, 3600, 21600, 86400],
          description: "Candle interval in seconds",
        },
        start: {
          type: "string",
          description: "Start time (ISO 8601)",
        },
        end: {
          type: "string",
          description: "End time (ISO 8601)",
        },
      },
      required: ["product_id", "granularity"],
    },
  },
  {
    name: "coinbase_get_product_stats",
    description: "Get 24hr stats for a product.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
      },
      required: ["product_id"],
    },
  },

  // ========== Trading ==========
  {
    name: "coinbase_create_order",
    description: "Place a new order.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (e.g., BTC-USD)",
        },
        side: {
          type: "string",
          enum: ["buy", "sell"],
          description: "Order side",
        },
        type: {
          type: "string",
          enum: ["limit", "market", "stop"],
          description: "Order type",
        },
        size: {
          type: "string",
          description: "Order size in base currency",
        },
        price: {
          type: "string",
          description: "Price (required for limit orders)",
        },
        funds: {
          type: "string",
          description: "Funds for market orders (alternative to size)",
        },
        time_in_force: {
          type: "string",
          enum: ["GTC", "GTT", "IOC", "FOK"],
          description: "Time in force",
        },
        post_only: {
          type: "boolean",
          description: "Post only (maker order)",
        },
        client_oid: {
          type: "string",
          description: "Client order ID for idempotency",
        },
      },
      required: ["product_id", "side", "type"],
    },
  },
  {
    name: "coinbase_cancel_order",
    description: "Cancel an order.",
    inputSchema: {
      type: "object",
      properties: {
        order_id: {
          type: "string",
          description: "Order ID to cancel",
        },
      },
      required: ["order_id"],
    },
  },
  {
    name: "coinbase_cancel_all_orders",
    description: "Cancel all orders.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID (optional, cancels all if not specified)",
        },
      },
    },
  },
  {
    name: "coinbase_get_orders",
    description: "Get orders.",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["open", "pending", "done", "all"],
          description: "Order status filter",
        },
        product_id: {
          type: "string",
          description: "Product ID filter",
        },
        limit: {
          type: "number",
          description: "Number of orders",
        },
      },
    },
  },
  {
    name: "coinbase_get_order",
    description: "Get order details.",
    inputSchema: {
      type: "object",
      properties: {
        order_id: {
          type: "string",
          description: "Order ID",
        },
      },
      required: ["order_id"],
    },
  },
  {
    name: "coinbase_get_fills",
    description: "Get fills/trades.",
    inputSchema: {
      type: "object",
      properties: {
        product_id: {
          type: "string",
          description: "Product ID filter",
        },
        order_id: {
          type: "string",
          description: "Order ID filter",
        },
        limit: {
          type: "number",
          description: "Number of fills",
        },
      },
    },
  },

  // ========== Account ==========
  {
    name: "coinbase_get_accounts",
    description: "Get all accounts.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coinbase_get_account",
    description: "Get account details.",
    inputSchema: {
      type: "object",
      properties: {
        account_id: {
          type: "string",
          description: "Account ID",
        },
      },
      required: ["account_id"],
    },
  },
  {
    name: "coinbase_get_account_history",
    description: "Get account ledger history.",
    inputSchema: {
      type: "object",
      properties: {
        account_id: {
          type: "string",
          description: "Account ID",
        },
      },
      required: ["account_id"],
    },
  },
  {
    name: "coinbase_get_account_holds",
    description: "Get account holds.",
    inputSchema: {
      type: "object",
      properties: {
        account_id: {
          type: "string",
          description: "Account ID",
        },
      },
      required: ["account_id"],
    },
  },

  // ========== Utility ==========
  {
    name: "coinbase_get_time",
    description: "Get Coinbase server time.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coinbase_health_check",
    description: "Check Coinbase API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
