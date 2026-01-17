/**
 * MCP Tool Definitions for Kalshi
 */

export const TOOLS = [
  // ========== Markets ==========
  {
    name: "kalshi_get_markets",
    description: "List markets with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Results limit (max: 1000)" },
        cursor: { type: "string", description: "Pagination cursor" },
        status: { type: "string", enum: ["open", "closed", "settled"], description: "Filter by status" },
        event_ticker: { type: "string", description: "Filter by event ticker" },
        series_ticker: { type: "string", description: "Filter by series ticker" },
        tickers: { type: "string", description: "Comma-separated market tickers" },
      },
    },
  },
  {
    name: "kalshi_get_market",
    description: "Get market details by ticker.",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Market ticker" },
      },
      required: ["ticker"],
    },
  },
  {
    name: "kalshi_get_market_orderbook",
    description: "Get market orderbook.",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Market ticker" },
        depth: { type: "number", description: "Orderbook depth" },
      },
      required: ["ticker"],
    },
  },
  {
    name: "kalshi_get_market_history",
    description: "Get market price history.",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Market ticker" },
        limit: { type: "number", description: "Results limit" },
        min_ts: { type: "number", description: "Minimum timestamp" },
        max_ts: { type: "number", description: "Maximum timestamp" },
      },
      required: ["ticker"],
    },
  },

  // ========== Events ==========
  {
    name: "kalshi_get_events",
    description: "List events with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Results limit" },
        cursor: { type: "string", description: "Pagination cursor" },
        status: { type: "string", enum: ["open", "closed", "settled"], description: "Filter by status" },
        series_ticker: { type: "string", description: "Filter by series" },
        with_nested_markets: { type: "boolean", description: "Include nested markets" },
      },
    },
  },
  {
    name: "kalshi_get_event",
    description: "Get event details by ticker.",
    inputSchema: {
      type: "object",
      properties: {
        event_ticker: { type: "string", description: "Event ticker" },
        with_nested_markets: { type: "boolean", description: "Include nested markets" },
      },
      required: ["event_ticker"],
    },
  },

  // ========== Series ==========
  {
    name: "kalshi_get_series",
    description: "List all series.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Orders ==========
  {
    name: "kalshi_create_order",
    description: "Place an order (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Market ticker" },
        action: { type: "string", enum: ["buy", "sell"], description: "Order action" },
        side: { type: "string", enum: ["yes", "no"], description: "Order side" },
        type: { type: "string", enum: ["limit", "market"], description: "Order type" },
        count: { type: "number", description: "Number of contracts" },
        yes_price: { type: "number", description: "Yes price in cents (1-99)" },
        no_price: { type: "number", description: "No price in cents (1-99)" },
        client_order_id: { type: "string", description: "Your order ID" },
        expiration_ts: { type: "number", description: "Order expiration timestamp" },
      },
      required: ["ticker", "action", "side", "type", "count"],
    },
  },
  {
    name: "kalshi_get_order",
    description: "Get order details (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        order_id: { type: "string", description: "Order ID" },
      },
      required: ["order_id"],
    },
  },
  {
    name: "kalshi_get_orders",
    description: "List orders (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Filter by ticker" },
        status: { type: "string", enum: ["resting", "canceled", "executed"], description: "Filter by status" },
        limit: { type: "number", description: "Results limit" },
        cursor: { type: "string", description: "Pagination cursor" },
      },
    },
  },
  {
    name: "kalshi_cancel_order",
    description: "Cancel an order (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        order_id: { type: "string", description: "Order ID to cancel" },
      },
      required: ["order_id"],
    },
  },
  {
    name: "kalshi_batch_create_orders",
    description: "Place multiple orders (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        orders: {
          type: "array",
          items: {
            type: "object",
            properties: {
              ticker: { type: "string" },
              action: { type: "string", enum: ["buy", "sell"] },
              side: { type: "string", enum: ["yes", "no"] },
              type: { type: "string", enum: ["limit", "market"] },
              count: { type: "number" },
              yes_price: { type: "number" },
            },
          },
          description: "Array of orders",
        },
      },
      required: ["orders"],
    },
  },
  {
    name: "kalshi_batch_cancel_orders",
    description: "Cancel multiple orders (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        order_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of order IDs to cancel",
        },
      },
      required: ["order_ids"],
    },
  },

  // ========== Positions ==========
  {
    name: "kalshi_get_positions",
    description: "Get all positions (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Results limit" },
        cursor: { type: "string", description: "Pagination cursor" },
        ticker: { type: "string", description: "Filter by ticker" },
        event_ticker: { type: "string", description: "Filter by event" },
      },
    },
  },

  // ========== Portfolio ==========
  {
    name: "kalshi_get_balance",
    description: "Get account balance (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Fills ==========
  {
    name: "kalshi_get_fills",
    description: "Get trade fills (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "Filter by ticker" },
        order_id: { type: "string", description: "Filter by order ID" },
        limit: { type: "number", description: "Results limit" },
        cursor: { type: "string", description: "Pagination cursor" },
      },
    },
  },

  // ========== Settlements ==========
  {
    name: "kalshi_get_settlements",
    description: "Get settlements (requires authentication).",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "number", description: "Results limit" },
        cursor: { type: "string", description: "Pagination cursor" },
      },
    },
  },

  // ========== Utility ==========
  {
    name: "kalshi_health_check",
    description: "Check Kalshi API health.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
