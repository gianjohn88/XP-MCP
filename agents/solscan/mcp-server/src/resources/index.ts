/**
 * MCP Resource Definitions for Solscan
 */

export const RESOURCES = [
  {
    uri: "solscan://tokens/top",
    name: "Top Tokens",
    description: "Top Solana tokens by market cap",
    mimeType: "application/json",
  },
  {
    uri: "solscan://tokens/trending",
    name: "Trending Tokens",
    description: "Currently trending tokens on Solana",
    mimeType: "application/json",
  },
  {
    uri: "solscan://nft/collections",
    name: "NFT Collections",
    description: "Top NFT collections on Solana",
    mimeType: "application/json",
  },
  {
    uri: "solscan://programs/popular",
    name: "Popular Programs",
    description: "Most used programs on Solana",
    mimeType: "application/json",
  },
  {
    uri: "solscan://chain/info",
    name: "Chain Info",
    description: "Current Solana chain information",
    mimeType: "application/json",
  },
];
