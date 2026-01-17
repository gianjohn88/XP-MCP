/**
 * MCP Tool Definitions for OKX
 */

export const TOOLS = [
  // ========== Market Data ==========
  {
    name: "okx_get_instruments",
    description: "Get trading instruments.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["SPOT", "MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
        instId: {
          type: "string",
          description: "Instrument ID (optional)",
        },
      },
      required: ["instType"],
    },
  },
  {
    name: "okx_get_orderbook",
    description: "Get order book depth.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID (e.g., BTC-USDT)",
        },
        sz: {
          type: "number",
          description: "Depth size (default: 20)",
        },
      },
      required: ["instId"],
    },
  },
  {
    name: "okx_get_ticker",
    description: "Get ticker for an instrument.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID (e.g., BTC-USDT)",
        },
      },
      required: ["instId"],
    },
  },
  {
    name: "okx_get_tickers",
    description: "Get all tickers for an instrument type.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["SPOT", "MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
      },
      required: ["instType"],
    },
  },
  {
    name: "okx_get_trades",
    description: "Get recent trades.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        limit: {
          type: "number",
          description: "Number of trades (default: 100)",
        },
      },
      required: ["instId"],
    },
  },
  {
    name: "okx_get_candles",
    description: "Get candlestick data.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        bar: {
          type: "string",
          enum: ["1m", "3m", "5m", "15m", "30m", "1H", "2H", "4H", "6H", "12H", "1D", "1W", "1M"],
          description: "Candle interval",
        },
        limit: {
          type: "number",
          description: "Number of candles (default: 100)",
        },
      },
      required: ["instId"],
    },
  },
  {
    name: "okx_get_funding_rate",
    description: "Get funding rate for perpetual swaps.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID (e.g., BTC-USDT-SWAP)",
        },
      },
      required: ["instId"],
    },
  },

  // ========== Trading ==========
  {
    name: "okx_create_order",
    description: "Place a new order.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        tdMode: {
          type: "string",
          enum: ["cash", "isolated", "cross"],
          description: "Trade mode",
        },
        side: {
          type: "string",
          enum: ["buy", "sell"],
          description: "Order side",
        },
        ordType: {
          type: "string",
          enum: ["market", "limit", "post_only", "fok", "ioc"],
          description: "Order type",
        },
        sz: {
          type: "string",
          description: "Order size",
        },
        px: {
          type: "string",
          description: "Price (required for limit orders)",
        },
        posSide: {
          type: "string",
          enum: ["long", "short", "net"],
          description: "Position side (for hedge mode)",
        },
        reduceOnly: {
          type: "boolean",
          description: "Reduce only order",
        },
        tgtCcy: {
          type: "string",
          description: "Target currency for market orders",
        },
        clOrdId: {
          type: "string",
          description: "Client order ID",
        },
      },
      required: ["instId", "tdMode", "side", "ordType", "sz"],
    },
  },
  {
    name: "okx_cancel_order",
    description: "Cancel an order.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        ordId: {
          type: "string",
          description: "Order ID",
        },
        clOrdId: {
          type: "string",
          description: "Client order ID (alternative to ordId)",
        },
      },
      required: ["instId"],
    },
  },
  {
    name: "okx_cancel_all_orders",
    description: "Cancel all orders.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["SPOT", "MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
        instId: {
          type: "string",
          description: "Instrument ID (optional)",
        },
      },
    },
  },
  {
    name: "okx_amend_order",
    description: "Modify an existing order.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        ordId: {
          type: "string",
          description: "Order ID",
        },
        newSz: {
          type: "string",
          description: "New size",
        },
        newPx: {
          type: "string",
          description: "New price",
        },
      },
      required: ["instId", "ordId"],
    },
  },
  {
    name: "okx_get_order",
    description: "Get order details.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        ordId: {
          type: "string",
          description: "Order ID",
        },
      },
      required: ["instId", "ordId"],
    },
  },
  {
    name: "okx_get_open_orders",
    description: "Get open orders.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["SPOT", "MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
        instId: {
          type: "string",
          description: "Instrument ID (optional)",
        },
      },
    },
  },
  {
    name: "okx_get_order_history",
    description: "Get order history.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["SPOT", "MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
        instId: {
          type: "string",
          description: "Instrument ID (optional)",
        },
        limit: {
          type: "number",
          description: "Number of orders",
        },
      },
    },
  },

  // ========== Account ==========
  {
    name: "okx_get_balance",
    description: "Get account balance.",
    inputSchema: {
      type: "object",
      properties: {
        ccy: {
          type: "string",
          description: "Currency (optional, all if not specified)",
        },
      },
    },
  },
  {
    name: "okx_get_positions",
    description: "Get positions.",
    inputSchema: {
      type: "object",
      properties: {
        instType: {
          type: "string",
          enum: ["MARGIN", "SWAP", "FUTURES", "OPTION"],
          description: "Instrument type",
        },
        instId: {
          type: "string",
          description: "Instrument ID (optional)",
        },
      },
    },
  },
  {
    name: "okx_set_leverage",
    description: "Set leverage for an instrument.",
    inputSchema: {
      type: "object",
      properties: {
        instId: {
          type: "string",
          description: "Instrument ID",
        },
        lever: {
          type: "string",
          description: "Leverage value",
        },
        mgnMode: {
          type: "string",
          enum: ["isolated", "cross"],
          description: "Margin mode",
        },
        posSide: {
          type: "string",
          enum: ["long", "short"],
          description: "Position side (for hedge mode)",
        },
      },
      required: ["instId", "lever", "mgnMode"],
    },
  },

  // ========== Utility ==========
  {
    name: "okx_get_time",
    description: "Get OKX server time.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "okx_health_check",
    description: "Check OKX API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
