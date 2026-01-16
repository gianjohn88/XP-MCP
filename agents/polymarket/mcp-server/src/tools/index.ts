/**
 * MCP Tool Definitions
 * 
 * Complete list of all Polymarket tools exposed via MCP.
 */

export const TOOLS = [
  // ========== GAMMA API (Market Discovery) ==========
  {
    name: "polymarket_get_markets",
    description: "Get prediction markets with filters. Returns market questions, prices, volume, liquidity, and metadata.",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["open", "resolved", "closed"],
          description: "Filter by market status",
        },
        limit: {
          type: "number",
          description: "Number of markets to return (1-100, default: 100)",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
        order: {
          type: "string",
          enum: ["volume", "liquidity", "created_at", "end_date"],
          description: "Field to order by",
        },
        ascending: {
          type: "boolean",
          description: "Sort ascending (default: false)",
        },
        tag: {
          type: "string",
          description: "Filter by tag slug",
        },
        category: {
          type: "string",
          description: "Filter by category slug",
        },
        query: {
          type: "string",
          description: "Search query string",
        },
        active: {
          type: "boolean",
          description: "Filter active markets only",
        },
        closed: {
          type: "boolean",
          description: "Include closed markets",
        },
        liquidity_min: {
          type: "number",
          description: "Minimum liquidity filter",
        },
        volume_min: {
          type: "number",
          description: "Minimum volume filter",
        },
        start_date_min: {
          type: "string",
          description: "Minimum start date (ISO format)",
        },
        end_date_max: {
          type: "string",
          description: "Maximum end date (ISO format)",
        },
      },
    },
  },
  {
    name: "polymarket_get_market",
    description: "Get detailed information about a specific market by ID. Returns full market data including tokens, rewards, and metadata.",
    inputSchema: {
      type: "object",
      properties: {
        market_id: {
          type: "string",
          description: "The market ID or condition ID",
        },
      },
      required: ["market_id"],
    },
  },
  {
    name: "polymarket_search_markets",
    description: "Search markets by query string with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query",
        },
        limit: {
          type: "number",
          description: "Number of results (default: 20)",
        },
        filters: {
          type: "object",
          description: "Additional filters (status, category, etc.)",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "polymarket_get_events",
    description: "Get events (groups of related markets).",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          description: "Filter by event status",
        },
        limit: {
          type: "number",
          description: "Number of events to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
        slug: {
          type: "string",
          description: "Filter by event slug",
        },
        tag: {
          type: "string",
          description: "Filter by tag",
        },
      },
    },
  },
  {
    name: "polymarket_get_event",
    description: "Get a specific event by ID with all its markets.",
    inputSchema: {
      type: "object",
      properties: {
        event_id: {
          type: "string",
          description: "The event ID",
        },
      },
      required: ["event_id"],
    },
  },
  {
    name: "polymarket_get_categories",
    description: "Get all market categories.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "polymarket_get_tags",
    description: "Get all market tags.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== CLOB API (Orderbook & Prices) ==========
  {
    name: "polymarket_get_orderbook",
    description: "Get the current orderbook (bids and asks) for a token. Returns price levels, spread, and liquidity.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token/asset ID (get from market data)",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_orderbooks",
    description: "Get orderbooks for multiple tokens at once.",
    inputSchema: {
      type: "object",
      properties: {
        token_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of token IDs",
        },
      },
      required: ["token_ids"],
    },
  },
  {
    name: "polymarket_get_price",
    description: "Get the execution price for buying or selling a specific number of shares.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
        side: {
          type: "string",
          enum: ["BUY", "SELL"],
          description: "Order side",
        },
        size: {
          type: "number",
          description: "Number of shares",
        },
      },
      required: ["token_id", "side", "size"],
    },
  },
  {
    name: "polymarket_get_prices",
    description: "Get midpoint prices for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        token_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of token IDs",
        },
      },
      required: ["token_ids"],
    },
  },
  {
    name: "polymarket_get_midpoint",
    description: "Get the midpoint price (average of best bid and ask) for a token.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_midpoints",
    description: "Get midpoint prices for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        token_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of token IDs",
        },
      },
      required: ["token_ids"],
    },
  },
  {
    name: "polymarket_get_spread",
    description: "Get the bid-ask spread for a token.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_spreads",
    description: "Get spreads for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        token_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of token IDs",
        },
      },
      required: ["token_ids"],
    },
  },
  {
    name: "polymarket_get_last_trade",
    description: "Get the last trade for a token.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_last_trades",
    description: "Get last trades for multiple tokens.",
    inputSchema: {
      type: "object",
      properties: {
        token_ids: {
          type: "array",
          items: { type: "string" },
          description: "Array of token IDs",
        },
      },
      required: ["token_ids"],
    },
  },
  {
    name: "polymarket_get_tick_size",
    description: "Get the minimum price increment for a token.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_neg_risk",
    description: "Check if a token has negative risk enabled.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID",
        },
      },
      required: ["token_id"],
    },
  },

  // ========== CLOB API (Trading - Authenticated) ==========
  {
    name: "polymarket_create_order",
    description: "Create a new order. Requires authentication. Returns unsigned order for signing.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "The token ID to trade",
        },
        side: {
          type: "string",
          enum: ["BUY", "SELL"],
          description: "Order side",
        },
        size: {
          type: "number",
          description: "Number of shares",
        },
        price: {
          type: "number",
          description: "Price per share (0.01-0.99)",
        },
        type: {
          type: "string",
          enum: ["LIMIT", "MARKET"],
          description: "Order type (default: LIMIT)",
        },
        time_in_force: {
          type: "string",
          enum: ["GTC", "GTD", "IOC", "FOK"],
          description: "Time in force (default: GTC)",
        },
        expiration: {
          type: "number",
          description: "Expiration timestamp (for GTD orders)",
        },
      },
      required: ["token_id", "side", "size", "price"],
    },
  },
  {
    name: "polymarket_post_order",
    description: "Submit a signed order to the exchange.",
    inputSchema: {
      type: "object",
      properties: {
        order: {
          type: "object",
          description: "The signed order object",
        },
      },
      required: ["order"],
    },
  },
  {
    name: "polymarket_cancel_order",
    description: "Cancel an open order.",
    inputSchema: {
      type: "object",
      properties: {
        order_id: {
          type: "string",
          description: "The order ID to cancel",
        },
      },
      required: ["order_id"],
    },
  },
  {
    name: "polymarket_cancel_orders",
    description: "Cancel multiple orders.",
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
  {
    name: "polymarket_cancel_all",
    description: "Cancel all open orders, optionally for a specific market.",
    inputSchema: {
      type: "object",
      properties: {
        market_id: {
          type: "string",
          description: "Optional market ID to cancel orders for",
        },
      },
    },
  },
  {
    name: "polymarket_get_order",
    description: "Get details of a specific order.",
    inputSchema: {
      type: "object",
      properties: {
        order_id: {
          type: "string",
          description: "The order ID",
        },
      },
      required: ["order_id"],
    },
  },
  {
    name: "polymarket_get_orders",
    description: "Get your orders with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        market: {
          type: "string",
          description: "Filter by market ID",
        },
        status: {
          type: "string",
          enum: ["OPEN", "FILLED", "CANCELED", "EXPIRED"],
          description: "Filter by order status",
        },
        limit: {
          type: "number",
          description: "Number of orders to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
      },
    },
  },
  {
    name: "polymarket_get_trades",
    description: "Get your trade history.",
    inputSchema: {
      type: "object",
      properties: {
        market: {
          type: "string",
          description: "Filter by market ID",
        },
        limit: {
          type: "number",
          description: "Number of trades to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
        before: {
          type: "string",
          description: "Filter trades before this timestamp",
        },
        after: {
          type: "string",
          description: "Filter trades after this timestamp",
        },
      },
    },
  },

  // ========== DATA API (Positions & History) ==========
  {
    name: "polymarket_get_positions",
    description: "Get all positions for a wallet address.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        market: {
          type: "string",
          description: "Filter by market ID",
        },
        limit: {
          type: "number",
          description: "Number of positions to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "polymarket_get_position",
    description: "Get position for a specific token.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        token_id: {
          type: "string",
          description: "Token ID",
        },
      },
      required: ["address", "token_id"],
    },
  },
  {
    name: "polymarket_get_balance",
    description: "Get USDC balance for a wallet.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "polymarket_get_allowances",
    description: "Get token allowances for a wallet.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "polymarket_get_trade_history",
    description: "Get trade history for a wallet.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        market: {
          type: "string",
          description: "Filter by market ID",
        },
        limit: {
          type: "number",
          description: "Number of trades to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
        start_ts: {
          type: "number",
          description: "Start timestamp (Unix)",
        },
        end_ts: {
          type: "number",
          description: "End timestamp (Unix)",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "polymarket_get_profit_loss",
    description: "Get profit/loss analytics for a wallet.",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        market: {
          type: "string",
          description: "Filter by market ID",
        },
        start_ts: {
          type: "number",
          description: "Start timestamp",
        },
        end_ts: {
          type: "number",
          description: "End timestamp",
        },
      },
      required: ["address"],
    },
  },
  {
    name: "polymarket_get_activity",
    description: "Get activity feed for a wallet (trades, deposits, withdrawals, etc.).",
    inputSchema: {
      type: "object",
      properties: {
        address: {
          type: "string",
          description: "Wallet address",
        },
        limit: {
          type: "number",
          description: "Number of activities to return",
        },
        offset: {
          type: "number",
          description: "Offset for pagination",
        },
        type: {
          type: "string",
          enum: ["TRADE", "DEPOSIT", "WITHDRAWAL", "REWARD", "FEE"],
          description: "Filter by activity type",
        },
      },
      required: ["address"],
    },
  },

  // ========== HISTORICAL DATA ==========
  {
    name: "polymarket_get_price_history",
    description: "Get historical price data for a token.",
    inputSchema: {
      type: "object",
      properties: {
        token_id: {
          type: "string",
          description: "Token ID",
        },
        interval: {
          type: "string",
          enum: ["1m", "5m", "15m", "1h", "4h", "1d"],
          description: "Time interval (default: 1h)",
        },
        start_ts: {
          type: "number",
          description: "Start timestamp",
        },
        end_ts: {
          type: "number",
          description: "End timestamp",
        },
        limit: {
          type: "number",
          description: "Number of data points",
        },
      },
      required: ["token_id"],
    },
  },
  {
    name: "polymarket_get_volume_history",
    description: "Get historical volume data for a market.",
    inputSchema: {
      type: "object",
      properties: {
        market_id: {
          type: "string",
          description: "Market ID",
        },
        interval: {
          type: "string",
          enum: ["1h", "4h", "1d", "1w"],
          description: "Time interval (default: 1d)",
        },
        start_ts: {
          type: "number",
          description: "Start timestamp",
        },
        end_ts: {
          type: "number",
          description: "End timestamp",
        },
      },
      required: ["market_id"],
    },
  },
  {
    name: "polymarket_get_liquidity_history",
    description: "Get historical liquidity data for a market.",
    inputSchema: {
      type: "object",
      properties: {
        market_id: {
          type: "string",
          description: "Market ID",
        },
        interval: {
          type: "string",
          enum: ["1h", "4h", "1d", "1w"],
          description: "Time interval (default: 1d)",
        },
        start_ts: {
          type: "number",
          description: "Start timestamp",
        },
        end_ts: {
          type: "number",
          description: "End timestamp",
        },
      },
      required: ["market_id"],
    },
  },

  // ========== UTILITY ==========
  {
    name: "polymarket_get_sampling_markets",
    description: "Get markets available for sampling/testing.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "polymarket_get_sampling_simplified_markets",
    description: "Get simplified sampling markets.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "polymarket_get_server_time",
    description: "Get current server timestamp.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "polymarket_health_check",
    description: "Check health status of all Polymarket APIs.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
