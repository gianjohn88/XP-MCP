/**
 * MCP Resource Definitions for Bybit
 */

export const RESOURCES = [
  {
    uri: "bybit://info",
    name: "Bybit API Info",
    description: "Information about Bybit API",
    mimeType: "application/json",
  },
  {
    uri: "bybit://categories",
    name: "Product Categories",
    description: "Explanation of different product categories",
    mimeType: "application/json",
  },
];

export const CATEGORIES = {
  spot: {
    name: "Spot",
    description: "Spot trading - buy and sell cryptocurrencies",
    features: ["No leverage", "Actual asset ownership", "Simple trading"],
  },
  linear: {
    name: "Linear (USDT Perpetual)",
    description: "USDT-margined perpetual contracts",
    features: ["Up to 100x leverage", "USDT settlement", "No expiry"],
  },
  inverse: {
    name: "Inverse Perpetual",
    description: "Coin-margined perpetual contracts",
    features: ["Up to 100x leverage", "Coin settlement", "No expiry"],
  },
  option: {
    name: "Options",
    description: "USDC options contracts",
    features: ["European style", "USDC settlement", "Various expiries"],
  },
};
