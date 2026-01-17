/**
 * MCP Tool Definitions for Bybit
 */

export const TOOLS = [
  // ========== Market Data ==========
  {
    name: "bybit_get_instruments",
    description: "Get trading instrument specifications.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "bybit_get_orderbook",
    description: "Get order book depth.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        limit: {
          type: "number",
          description: "Depth limit (default: 50)",
        },
      },
      required: ["category", "symbol"],
    },
  },
  {
    name: "bybit_get_tickers",
    description: "Get ticker information.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "bybit_get_klines",
    description: "Get candlestick/kline data.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        interval: {
          type: "string",
          enum: ["1", "3", "5", "15", "30", "60", "120", "240", "360", "720", "D", "M", "W"],
          description: "Kline interval",
        },
        limit: {
          type: "number",
          description: "Number of klines (default: 200)",
        },
      },
      required: ["category", "symbol", "interval"],
    },
  },
  {
    name: "bybit_get_trades",
    description: "Get recent trades.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        limit: {
          type: "number",
          description: "Number of trades (default: 100)",
        },
      },
      required: ["category", "symbol"],
    },
  },
  {
    name: "bybit_get_funding_rate",
    description: "Get funding rate history.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["linear", "inverse"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        limit: {
          type: "number",
          description: "Number of records (default: 200)",
        },
      },
      required: ["category", "symbol"],
    },
  },

  // ========== Trading ==========
  {
    name: "bybit_create_order",
    description: "Place a new order.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        side: {
          type: "string",
          enum: ["Buy", "Sell"],
          description: "Order side",
        },
        orderType: {
          type: "string",
          enum: ["Market", "Limit"],
          description: "Order type",
        },
        qty: {
          type: "string",
          description: "Order quantity",
        },
        price: {
          type: "string",
          description: "Order price (required for Limit)",
        },
        timeInForce: {
          type: "string",
          enum: ["GTC", "IOC", "FOK", "PostOnly"],
          description: "Time in force",
        },
        reduceOnly: {
          type: "boolean",
          description: "Reduce only order",
        },
        takeProfit: {
          type: "string",
          description: "Take profit price",
        },
        stopLoss: {
          type: "string",
          description: "Stop loss price",
        },
      },
      required: ["category", "symbol", "side", "orderType", "qty"],
    },
  },
  {
    name: "bybit_amend_order",
    description: "Modify an existing order.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        orderId: {
          type: "string",
          description: "Order ID",
        },
        qty: {
          type: "string",
          description: "New quantity",
        },
        price: {
          type: "string",
          description: "New price",
        },
      },
      required: ["category", "symbol", "orderId"],
    },
  },
  {
    name: "bybit_cancel_order",
    description: "Cancel an order.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        orderId: {
          type: "string",
          description: "Order ID",
        },
      },
      required: ["category", "symbol", "orderId"],
    },
  },
  {
    name: "bybit_cancel_all_orders",
    description: "Cancel all orders.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "bybit_get_open_orders",
    description: "Get open orders.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "bybit_get_order_history",
    description: "Get order history.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
        limit: {
          type: "number",
          description: "Number of orders (default: 50)",
        },
      },
      required: ["category"],
    },
  },

  // ========== Position ==========
  {
    name: "bybit_get_positions",
    description: "Get positions.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },
  {
    name: "bybit_set_leverage",
    description: "Set leverage for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["linear", "inverse"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        buyLeverage: {
          type: "string",
          description: "Buy leverage",
        },
        sellLeverage: {
          type: "string",
          description: "Sell leverage",
        },
      },
      required: ["category", "symbol", "buyLeverage", "sellLeverage"],
    },
  },
  {
    name: "bybit_set_trading_stop",
    description: "Set take profit and stop loss.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["linear", "inverse"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name",
        },
        takeProfit: {
          type: "string",
          description: "Take profit price",
        },
        stopLoss: {
          type: "string",
          description: "Stop loss price",
        },
      },
      required: ["category", "symbol"],
    },
  },

  // ========== Account ==========
  {
    name: "bybit_get_wallet_balance",
    description: "Get wallet balance.",
    inputSchema: {
      type: "object",
      properties: {
        accountType: {
          type: "string",
          enum: ["UNIFIED", "CONTRACT", "SPOT"],
          description: "Account type",
        },
      },
      required: ["accountType"],
    },
  },
  {
    name: "bybit_get_fee_rate",
    description: "Get trading fee rates.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["spot", "linear", "inverse", "option"],
          description: "Product category",
        },
        symbol: {
          type: "string",
          description: "Symbol name (optional)",
        },
      },
      required: ["category"],
    },
  },

  // ========== Utility ==========
  {
    name: "bybit_get_server_time",
    description: "Get Bybit server time.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "bybit_health_check",
    description: "Check Bybit API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
