/**
 * MCP Tool Definitions for CoinGecko
 */

export const TOOLS = [
  // ========== Simple ==========
  {
    name: "coingecko_get_price",
    description: "Get simple price for coins.",
    inputSchema: {
      type: "object",
      properties: {
        ids: { type: "string", description: "Coin IDs, comma-separated (e.g., bitcoin,ethereum)" },
        vs_currencies: { type: "string", description: "Target currencies (e.g., usd,eur)" },
        include_market_cap: { type: "boolean", description: "Include market cap" },
        include_24hr_vol: { type: "boolean", description: "Include 24h volume" },
        include_24hr_change: { type: "boolean", description: "Include 24h change" },
      },
      required: ["ids", "vs_currencies"],
    },
  },
  {
    name: "coingecko_get_token_price",
    description: "Get token price by contract address.",
    inputSchema: {
      type: "object",
      properties: {
        platform: { type: "string", description: "Platform ID (e.g., ethereum, solana)" },
        contract_addresses: { type: "string", description: "Contract addresses, comma-separated" },
        vs_currencies: { type: "string", description: "Target currencies" },
      },
      required: ["platform", "contract_addresses", "vs_currencies"],
    },
  },
  {
    name: "coingecko_get_supported_vs_currencies",
    description: "Get list of supported vs currencies.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Coins ==========
  {
    name: "coingecko_get_coins_list",
    description: "Get list of all coins.",
    inputSchema: {
      type: "object",
      properties: {
        include_platform: { type: "boolean", description: "Include platform contract addresses" },
      },
    },
  },
  {
    name: "coingecko_get_coins_markets",
    description: "Get coins with market data.",
    inputSchema: {
      type: "object",
      properties: {
        vs_currency: { type: "string", description: "Target currency (e.g., usd)" },
        ids: { type: "string", description: "Filter by coin IDs" },
        category: { type: "string", description: "Filter by category" },
        order: { type: "string", enum: ["market_cap_desc", "market_cap_asc", "volume_desc", "volume_asc"], description: "Sort order" },
        per_page: { type: "number", description: "Results per page (max: 250)" },
        page: { type: "number", description: "Page number" },
        sparkline: { type: "boolean", description: "Include sparkline" },
        price_change_percentage: { type: "string", description: "Include price changes (1h,24h,7d,14d,30d,200d,1y)" },
      },
      required: ["vs_currency"],
    },
  },
  {
    name: "coingecko_get_coin",
    description: "Get detailed coin data.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Coin ID (e.g., bitcoin)" },
        localization: { type: "boolean", description: "Include localized data" },
        tickers: { type: "boolean", description: "Include tickers" },
        market_data: { type: "boolean", description: "Include market data" },
        community_data: { type: "boolean", description: "Include community data" },
        developer_data: { type: "boolean", description: "Include developer data" },
        sparkline: { type: "boolean", description: "Include sparkline" },
      },
      required: ["id"],
    },
  },
  {
    name: "coingecko_get_coin_tickers",
    description: "Get coin tickers (trading pairs).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Coin ID" },
        exchange_ids: { type: "string", description: "Filter by exchange IDs" },
        page: { type: "number", description: "Page number" },
      },
      required: ["id"],
    },
  },
  {
    name: "coingecko_get_coin_history",
    description: "Get historical data for a specific date.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Coin ID" },
        date: { type: "string", description: "Date in dd-mm-yyyy format" },
        localization: { type: "boolean", description: "Include localized data" },
      },
      required: ["id", "date"],
    },
  },
  {
    name: "coingecko_get_coin_market_chart",
    description: "Get market chart data (price, market cap, volume over time).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Coin ID" },
        vs_currency: { type: "string", description: "Target currency" },
        days: { type: "string", description: "Days of data (1,7,14,30,90,180,365,max)" },
        interval: { type: "string", description: "Data interval (daily)" },
      },
      required: ["id", "vs_currency", "days"],
    },
  },
  {
    name: "coingecko_get_coin_ohlc",
    description: "Get OHLC candlestick data.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Coin ID" },
        vs_currency: { type: "string", description: "Target currency" },
        days: { type: "string", description: "Days of data (1,7,14,30,90,180,365)" },
      },
      required: ["id", "vs_currency", "days"],
    },
  },

  // ========== Categories ==========
  {
    name: "coingecko_get_categories_list",
    description: "Get list of all categories.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coingecko_get_categories",
    description: "Get categories with market data.",
    inputSchema: {
      type: "object",
      properties: {
        order: { type: "string", description: "Sort order" },
      },
    },
  },

  // ========== Exchanges ==========
  {
    name: "coingecko_get_exchanges",
    description: "Get list of exchanges.",
    inputSchema: {
      type: "object",
      properties: {
        per_page: { type: "number", description: "Results per page" },
        page: { type: "number", description: "Page number" },
      },
    },
  },
  {
    name: "coingecko_get_exchange",
    description: "Get exchange details.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Exchange ID (e.g., binance)" },
      },
      required: ["id"],
    },
  },
  {
    name: "coingecko_get_exchange_tickers",
    description: "Get exchange tickers.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Exchange ID" },
        coin_ids: { type: "string", description: "Filter by coin IDs" },
        page: { type: "number", description: "Page number" },
      },
      required: ["id"],
    },
  },

  // ========== Trending ==========
  {
    name: "coingecko_get_trending",
    description: "Get trending coins.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Global ==========
  {
    name: "coingecko_get_global",
    description: "Get global market data.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coingecko_get_global_defi",
    description: "Get global DeFi market data.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },

  // ========== Utility ==========
  {
    name: "coingecko_ping",
    description: "Check CoinGecko API status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "coingecko_health_check",
    description: "Check CoinGecko API health.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
