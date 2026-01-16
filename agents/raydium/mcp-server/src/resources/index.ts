/**
 * MCP Resource Definitions for Raydium
 */

export const RESOURCES = [
  {
    uri: "raydium://info",
    name: "Raydium API Info",
    description: "Information about Raydium API",
    mimeType: "application/json",
  },
  {
    uri: "raydium://pool-types",
    name: "Pool Types",
    description: "Explanation of different pool types",
    mimeType: "application/json",
  },
  {
    uri: "raydium://common-tokens",
    name: "Common Tokens",
    description: "List of commonly traded tokens with addresses",
    mimeType: "application/json",
  },
];

export const COMMON_TOKENS = [
  { symbol: "SOL", name: "Solana", address: "So11111111111111111111111111111111111111112", decimals: 9 },
  { symbol: "USDC", name: "USD Coin", address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 },
  { symbol: "USDT", name: "Tether USD", address: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", decimals: 6 },
  { symbol: "RAY", name: "Raydium", address: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R", decimals: 6 },
  { symbol: "BONK", name: "Bonk", address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", decimals: 5 },
  { symbol: "JUP", name: "Jupiter", address: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", decimals: 6 },
  { symbol: "WIF", name: "dogwifhat", address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", decimals: 6 },
  { symbol: "ORCA", name: "Orca", address: "orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE", decimals: 6 },
];

export const POOL_TYPES = {
  standard: {
    name: "Standard (AMM v4)",
    description: "Classic constant-product AMM pools",
    features: [
      "Simple x*y=k formula",
      "Full range liquidity",
      "Lower capital efficiency",
      "Best for stable pairs",
    ],
  },
  concentrated: {
    name: "Concentrated Liquidity (CLMM)",
    description: "Concentrated liquidity pools with custom price ranges",
    features: [
      "Custom price ranges",
      "Higher capital efficiency",
      "Active management required",
      "Best for active LPs",
    ],
  },
  cpmm: {
    name: "CPMM",
    description: "Constant product market maker pools (Anchor-compatible)",
    features: [
      "Anchor program compatible",
      "Similar to AMM v4",
      "Newer implementation",
    ],
  },
};
