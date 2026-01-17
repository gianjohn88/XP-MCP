/**
 * MCP Resource Definitions for CoinMarketCap
 */

export const RESOURCES = [
  {
    uri: "cmc://info",
    name: "CoinMarketCap API Info",
    description: "Information about CoinMarketCap API",
    mimeType: "application/json",
  },
  {
    uri: "cmc://plans",
    name: "API Plans",
    description: "Available API plans and limits",
    mimeType: "application/json",
  },
];

export const PLANS = {
  basic: {
    name: "Basic (Free)",
    credits_monthly: 10000,
    rate_limit: "30 req/min",
    features: ["Latest quotes", "Listings", "Global metrics"],
  },
  hobbyist: {
    name: "Hobbyist",
    credits_monthly: 40000,
    rate_limit: "30 req/min",
    features: ["All Basic features", "Historical data"],
  },
  startup: {
    name: "Startup",
    credits_monthly: 120000,
    rate_limit: "60 req/min",
    features: ["All Hobbyist features", "More historical data"],
  },
  standard: {
    name: "Standard",
    credits_monthly: 500000,
    rate_limit: "90 req/min",
    features: ["All Startup features", "Exchange data"],
  },
  professional: {
    name: "Professional",
    credits_monthly: 2000000,
    rate_limit: "90 req/min",
    features: ["All Standard features", "Full access"],
  },
};
