/**
 * MCP Tool Definitions for Lighter
 */

export const TOOLS = [
  // Markets
  {
    name: "lighter_get_markets",
    description: "List all available markets.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lighter_get_market",
    description: "Get market details.",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Market ID (e.g., ETH-USDC)" },
      },
      required: ["marketId"],
    },
  },
  {
    name: "lighter_get_orderbook",
    description: "Get order book for a market.",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Market ID" },
        depth: { type: "number", description: "Order book depth" },
      },
      required: ["marketId"],
    },
  },
  {
    name: "lighter_get_trades",
    description: "Get recent trades for a market.",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Market ID" },
        limit: { type: "number", description: "Number of trades" },
      },
      required: ["marketId"],
    },
  },
  {
    name: "lighter_get_candles",
    description: "Get candlestick data.",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Market ID" },
        interval: { type: "string", description: "Candle interval (1m, 5m, 1h, etc.)" },
        limit: { type: "number", description: "Number of candles" },
      },
      required: ["marketId", "interval"],
    },
  },

  // Orders
  {
    name: "lighter_create_order",
    description: "Place an order (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Market ID" },
        side: { type: "string", enum: ["buy", "sell"], description: "Order side" },
        type: { type: "string", enum: ["limit", "market"], description: "Order type" },
        price: { type: "string", description: "Order price (for limit orders)" },
        size: { type: "string", description: "Order size" },
        timeInForce: { type: "string", enum: ["GTC", "IOC", "FOK"], description: "Time in force" },
      },
      required: ["marketId", "side", "type", "size"],
    },
  },
  {
    name: "lighter_cancel_order",
    description: "Cancel an order (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        orderId: { type: "string", description: "Order ID to cancel" },
      },
      required: ["orderId"],
    },
  },
  {
    name: "lighter_get_orders",
    description: "List orders (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Filter by market" },
        status: { type: "string", description: "Filter by status" },
      },
    },
  },
  {
    name: "lighter_get_order",
    description: "Get order details (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        orderId: { type: "string", description: "Order ID" },
      },
      required: ["orderId"],
    },
  },

  // Account
  {
    name: "lighter_get_account",
    description: "Get account info (requires authentication).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lighter_get_positions",
    description: "Get positions (requires authentication).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lighter_get_balances",
    description: "Get balances (requires authentication).",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "lighter_get_fills",
    description: "Get trade fills (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        marketId: { type: "string", description: "Filter by market" },
        limit: { type: "number", description: "Number of fills" },
      },
    },
  },

  // Utility
  {
    name: "lighter_health_check",
    description: "Check Lighter API health.",
    inputSchema: { type: "object", properties: {} },
  },
];
