/**
 * MCP Resource Definitions for CoinGecko
 */

export const RESOURCES = [
  {
    uri: "coingecko://info",
    name: "CoinGecko API Info",
    description: "Information about CoinGecko API",
    mimeType: "application/json",
  },
  {
    uri: "coingecko://rate-limits",
    name: "Rate Limits",
    description: "API rate limits by plan",
    mimeType: "application/json",
  },
];

export const RATE_LIMITS = {
  public: {
    name: "Public (Free)",
    rate_limit: "10-30 calls/min",
    features: ["Basic endpoints", "No API key required"],
  },
  demo: {
    name: "Demo",
    rate_limit: "30 calls/min",
    features: ["All public endpoints", "Demo API key"],
  },
  analyst: {
    name: "Analyst",
    rate_limit: "500 calls/min",
    features: ["All endpoints", "Higher limits"],
  },
  lite: {
    name: "Lite",
    rate_limit: "500 calls/min",
    features: ["All endpoints", "Commercial use"],
  },
  pro: {
    name: "Pro",
    rate_limit: "1000 calls/min",
    features: ["All endpoints", "Priority support"],
  },
};
