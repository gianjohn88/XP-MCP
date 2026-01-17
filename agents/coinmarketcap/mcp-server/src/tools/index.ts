/**
 * MCP Tool Definitions for CoinMarketCap
 */

export const TOOLS = [
  // ========== Cryptocurrency ==========
  {
    name: "cmc_get_map",
    description: "Get ID map for all cryptocurrencies.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset (default: 1)" },
        limit: { type: "number", description: "Results per page (max: 5000)" },
        sort: { type: "string", enum: ["cmc_rank", "id"], description: "Sort field" },
        symbol: { type: "string", description: "Filter by symbol(s), comma-separated" },
      },
    },
  },
  {
    name: "cmc_get_metadata",
    description: "Get metadata for cryptocurrencies (logo, description, links).",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "CMC ID(s), comma-separated" },
        slug: { type: "string", description: "Slug(s), comma-separated" },
        symbol: { type: "string", description: "Symbol(s), comma-separated" },
      },
    },
  },
  {
    name: "cmc_get_listings",
    description: "Get latest cryptocurrency listings with market data.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results (max: 5000)" },
        convert: { type: "string", description: "Quote currency (default: USD)" },
        sort: { type: "string", description: "Sort field (market_cap, volume_24h, etc.)" },
        sort_dir: { type: "string", enum: ["asc", "desc"], description: "Sort direction" },
        price_min: { type: "number", description: "Min price filter" },
        price_max: { type: "number", description: "Max price filter" },
        market_cap_min: { type: "number", description: "Min market cap" },
        market_cap_max: { type: "number", description: "Max market cap" },
        volume_24h_min: { type: "number", description: "Min 24h volume" },
        cryptocurrency_type: { type: "string", enum: ["all", "coins", "tokens"], description: "Type filter" },
        tag: { type: "string", description: "Filter by tag" },
      },
    },
  },
  {
    name: "cmc_get_quotes",
    description: "Get latest quotes for specific cryptocurrencies.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "CMC ID(s), comma-separated" },
        slug: { type: "string", description: "Slug(s), comma-separated" },
        symbol: { type: "string", description: "Symbol(s), comma-separated" },
        convert: { type: "string", description: "Quote currency (default: USD)" },
      },
    },
  },
  {
    name: "cmc_get_market_pairs",
    description: "Get market pairs for a cryptocurrency.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "CMC ID" },
        slug: { type: "string", description: "Slug" },
        symbol: { type: "string", description: "Symbol" },
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
        convert: { type: "string", description: "Quote currency" },
      },
    },
  },
  {
    name: "cmc_get_ohlcv_latest",
    description: "Get latest OHLCV data.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "CMC ID(s)" },
        symbol: { type: "string", description: "Symbol(s)" },
        convert: { type: "string", description: "Quote currency" },
      },
    },
  },
  {
    name: "cmc_get_ohlcv_historical",
    description: "Get historical OHLCV data.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "CMC ID" },
        slug: { type: "string", description: "Slug" },
        symbol: { type: "string", description: "Symbol" },
        time_start: { type: "string", description: "Start date (ISO 8601)" },
        time_end: { type: "string", description: "End date (ISO 8601)" },
        interval: { type: "string", enum: ["hourly", "daily", "weekly", "monthly"], description: "Interval" },
        convert: { type: "string", description: "Quote currency" },
      },
    },
  },
  {
    name: "cmc_get_categories",
    description: "Get cryptocurrency categories.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
      },
    },
  },
  {
    name: "cmc_get_category",
    description: "Get coins in a specific category.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Category ID" },
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
        convert: { type: "string", description: "Quote currency" },
      },
      required: ["id"],
    },
  },
  {
    name: "cmc_get_trending",
    description: "Get trending cryptocurrencies.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
        time_period: { type: "string", enum: ["24h", "30d", "7d"], description: "Time period" },
        convert: { type: "string", description: "Quote currency" },
      },
    },
  },

  // ========== Exchange ==========
  {
    name: "cmc_get_exchange_map",
    description: "Get exchange ID map.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
        sort: { type: "string", description: "Sort field" },
      },
    },
  },
  {
    name: "cmc_get_exchange_metadata",
    description: "Get exchange metadata.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Exchange ID(s)" },
        slug: { type: "string", description: "Exchange slug(s)" },
      },
    },
  },
  {
    name: "cmc_get_exchange_listings",
    description: "Get exchange listings.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
        sort: { type: "string", description: "Sort field" },
        sort_dir: { type: "string", enum: ["asc", "desc"], description: "Sort direction" },
        convert: { type: "string", description: "Quote currency" },
      },
    },
  },

  // ========== Global Metrics ==========
  {
    name: "cmc_get_global_metrics",
    description: "Get global market metrics.",
    inputSchema: {
      type: "object",
      properties: {
        convert: { type: "string", description: "Quote currency (default: USD)" },
      },
    },
  },

  // ========== Tools ==========
  {
    name: "cmc_price_conversion",
    description: "Convert between currencies.",
    inputSchema: {
      type: "object",
      properties: {
        amount: { type: "number", description: "Amount to convert" },
        id: { type: "string", description: "CMC ID of source currency" },
        symbol: { type: "string", description: "Symbol of source currency" },
        convert: { type: "string", description: "Target currency(ies), comma-separated" },
      },
      required: ["amount", "convert"],
    },
  },
  {
    name: "cmc_get_fiat_map",
    description: "Get fiat currency map.",
    inputSchema: {
      type: "object",
      properties: {
        start: { type: "number", description: "Offset" },
        limit: { type: "number", description: "Results" },
      },
    },
  },

  // ========== Utility ==========
  {
    name: "cmc_get_key_info",
    description: "Get API key usage information.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "cmc_health_check",
    description: "Check CoinMarketCap API health status.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
