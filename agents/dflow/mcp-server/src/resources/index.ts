/**
 * MCP Resource Definitions for DFlow
 */

export const RESOURCES = [
  {
    uri: "dflow://info",
    name: "DFlow API Info",
    description: "Information about DFlow Swap API",
    mimeType: "application/json",
  },
  {
    uri: "dflow://swap-types",
    name: "Swap Types",
    description: "Comparison of imperative vs declarative swaps",
    mimeType: "application/json",
  },
  {
    uri: "dflow://common-tokens",
    name: "Common Tokens",
    description: "List of commonly traded tokens with addresses",
    mimeType: "application/json",
  },
];

export const COMMON_TOKENS = [
  { symbol: "SOL", name: "Solana", mint: "So11111111111111111111111111111111111111112", decimals: 9 },
  { symbol: "USDC", name: "USD Coin", mint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 },
  { symbol: "USDT", name: "Tether USD", mint: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", decimals: 6 },
  { symbol: "BONK", name: "Bonk", mint: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", decimals: 5 },
  { symbol: "JUP", name: "Jupiter", mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", decimals: 6 },
  { symbol: "RAY", name: "Raydium", mint: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R", decimals: 6 },
  { symbol: "ORCA", name: "Orca", mint: "orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE", decimals: 6 },
  { symbol: "WIF", name: "dogwifhat", mint: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", decimals: 6 },
];

export const SWAP_TYPES = {
  imperative: {
    name: "Imperative Swaps",
    description: "Full control over route and execution",
    features: [
      "Exact route specification",
      "Immediate execution",
      "Quote is exact price",
      "Best for simple swaps",
    ],
    endpoints: ["/quote", "/swap", "/swap-instructions"],
  },
  declarative: {
    name: "Declarative Swaps",
    description: "Intent-based swaps with DFlow execution",
    features: [
      "DFlow finds best execution",
      "May take time to fill",
      "Minimum output guaranteed",
      "Best for large orders",
    ],
    endpoints: ["/submit-intent", "/intent-status"],
  },
  order: {
    name: "Order API",
    description: "Unified endpoint for quote + transaction",
    features: [
      "Single call for quote and tx",
      "Supports sync and async",
      "Simplified integration",
    ],
    endpoints: ["/order", "/order-status"],
  },
};
