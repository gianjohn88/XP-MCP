/**
 * MCP Resource Definitions for Jupiter
 */

export const RESOURCES = [
  {
    uri: "jupiter://info",
    name: "Jupiter API Info",
    description: "Information about Jupiter Swap API",
    mimeType: "application/json",
  },
  {
    uri: "jupiter://common-tokens",
    name: "Common Tokens",
    description: "List of commonly traded tokens with addresses",
    mimeType: "application/json",
  },
  {
    uri: "jupiter://dexes",
    name: "Supported DEXes",
    description: "List of DEXes aggregated by Jupiter",
    mimeType: "application/json",
  },
];

export const COMMON_TOKENS = [
  { symbol: "SOL", name: "Solana", address: "So11111111111111111111111111111111111111112", decimals: 9 },
  { symbol: "USDC", name: "USD Coin", address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 },
  { symbol: "USDT", name: "Tether USD", address: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", decimals: 6 },
  { symbol: "BONK", name: "Bonk", address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263", decimals: 5 },
  { symbol: "JUP", name: "Jupiter", address: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", decimals: 6 },
  { symbol: "RAY", name: "Raydium", address: "4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R", decimals: 6 },
  { symbol: "ORCA", name: "Orca", address: "orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE", decimals: 6 },
  { symbol: "WIF", name: "dogwifhat", address: "EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm", decimals: 6 },
  { symbol: "PYTH", name: "Pyth Network", address: "HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3", decimals: 6 },
  { symbol: "JTO", name: "Jito", address: "jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mCL", decimals: 9 },
];

export const SUPPORTED_DEXES = [
  "Raydium",
  "Raydium CLMM",
  "Orca",
  "Orca Whirlpool",
  "Meteora",
  "Meteora DLMM",
  "Phoenix",
  "Lifinity",
  "OpenBook",
  "Cropper",
  "Saros",
  "Aldrin",
  "Crema",
  "Saber",
  "Mercurial",
  "GooseFX",
  "Marinade",
  "Stepn",
  "Invariant",
  "Dradex",
  "Helium Network",
];
