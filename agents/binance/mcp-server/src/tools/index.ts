/**
 * MCP Tool Definitions for Binance
 */

export const TOOLS = [
  // ========== Market Data ==========
  {
    name: "binance_get_exchange_info",
    description: "Get exchange trading rules and symbol information.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair (e.g., BTCUSDT). Optional - returns all if not specified.",
        },
      },
    },
  },
  {
    name: "binance_get_orderbook",
    description: "Get order book depth for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair (e.g., BTCUSDT)",
        },
        limit: {
          type: "number",
          description: "Depth limit (default: 100, max: 5000)",
        },
      },
      required: ["symbol"],
    },
  },
  {
    name: "binance_get_trades",
    description: "Get recent trades for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        limit: {
          type: "number",
          description: "Number of trades (default: 500, max: 1000)",
        },
      },
      required: ["symbol"],
    },
  },
  {
    name: "binance_get_klines",
    description: "Get candlestick/kline data.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        interval: {
          type: "string",
          enum: ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "6h", "8h", "12h", "1d", "3d", "1w", "1M"],
          description: "Kline interval",
        },
        startTime: {
          type: "number",
          description: "Start time in milliseconds",
        },
        endTime: {
          type: "number",
          description: "End time in milliseconds",
        },
        limit: {
          type: "number",
          description: "Number of klines (default: 500, max: 1000)",
        },
      },
      required: ["symbol", "interval"],
    },
  },
  {
    name: "binance_get_ticker_24h",
    description: "Get 24-hour price change statistics.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair. Optional - returns all if not specified.",
        },
      },
    },
  },
  {
    name: "binance_get_ticker_price",
    description: "Get current price for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair. Optional - returns all if not specified.",
        },
      },
    },
  },
  {
    name: "binance_get_avg_price",
    description: "Get current average price for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
      },
      required: ["symbol"],
    },
  },

  // ========== Trading ==========
  {
    name: "binance_create_order",
    description: "Place a new order. Requires API key with trading permissions.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        side: {
          type: "string",
          enum: ["BUY", "SELL"],
          description: "Order side",
        },
        type: {
          type: "string",
          enum: ["LIMIT", "MARKET", "STOP_LOSS", "STOP_LOSS_LIMIT", "TAKE_PROFIT", "TAKE_PROFIT_LIMIT", "LIMIT_MAKER"],
          description: "Order type",
        },
        timeInForce: {
          type: "string",
          enum: ["GTC", "IOC", "FOK"],
          description: "Time in force (required for LIMIT orders)",
        },
        quantity: {
          type: "string",
          description: "Order quantity",
        },
        quoteOrderQty: {
          type: "string",
          description: "Quote order quantity (for MARKET orders)",
        },
        price: {
          type: "string",
          description: "Order price (required for LIMIT orders)",
        },
        stopPrice: {
          type: "string",
          description: "Stop price (for STOP orders)",
        },
        newOrderRespType: {
          type: "string",
          enum: ["ACK", "RESULT", "FULL"],
          description: "Response type (default: FULL)",
        },
      },
      required: ["symbol", "side", "type"],
    },
  },
  {
    name: "binance_cancel_order",
    description: "Cancel an existing order.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        orderId: {
          type: "number",
          description: "Order ID to cancel",
        },
      },
      required: ["symbol", "orderId"],
    },
  },
  {
    name: "binance_cancel_all_orders",
    description: "Cancel all open orders for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
      },
      required: ["symbol"],
    },
  },
  {
    name: "binance_get_order",
    description: "Get order status.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        orderId: {
          type: "number",
          description: "Order ID",
        },
      },
      required: ["symbol", "orderId"],
    },
  },
  {
    name: "binance_get_open_orders",
    description: "Get all open orders.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair. Optional - returns all if not specified.",
        },
      },
    },
  },
  {
    name: "binance_get_all_orders",
    description: "Get all orders (open, filled, cancelled).",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        limit: {
          type: "number",
          description: "Number of orders (default: 500, max: 1000)",
        },
      },
      required: ["symbol"],
    },
  },

  // ========== Account ==========
  {
    name: "binance_get_account",
    description: "Get account information including balances.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "binance_get_my_trades",
    description: "Get trade history for a symbol.",
    inputSchema: {
      type: "object",
      properties: {
        symbol: {
          type: "string",
          description: "Trading pair",
        },
        limit: {
          type: "number",
          description: "Number of trades (default: 500, max: 1000)",
        },
      },
      required: ["symbol"],
    },
  },

  // ========== Utility ==========
  {
    name: "binance_get_server_time",
    description: "Get Binance server time.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "binance_ping",
    description: "Test connectivity to Binance API.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "binance_health_check",
    description: "Check Binance API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
