/**
 * MCP Resource Definitions for Helius
 */

export const RESOURCES = [
  {
    uri: "helius://api/info",
    name: "Helius API Info",
    description: "Information about Helius API capabilities and rate limits",
    mimeType: "application/json",
  },
  {
    uri: "helius://transaction-types",
    name: "Transaction Types",
    description: "List of all supported transaction types for filtering",
    mimeType: "application/json",
  },
  {
    uri: "helius://sources",
    name: "Transaction Sources",
    description: "List of all supported transaction sources (protocols/marketplaces)",
    mimeType: "application/json",
  },
];

export const TRANSACTION_TYPES = [
  "UNKNOWN",
  "NFT_BID",
  "NFT_BID_CANCELLED",
  "NFT_LISTING",
  "NFT_CANCEL_LISTING",
  "NFT_SALE",
  "NFT_MINT",
  "COMPRESSED_NFT_MINT",
  "COMPRESSED_NFT_TRANSFER",
  "COMPRESSED_NFT_BURN",
  "TRANSFER",
  "BURN",
  "BURN_NFT",
  "SWAP",
  "DEPOSIT",
  "WITHDRAW",
  "STAKE_TOKEN",
  "UNSTAKE_TOKEN",
  "STAKE_SOL",
  "UNSTAKE_SOL",
  "CLAIM_REWARDS",
  "TOKEN_MINT",
  "CLOSE_ACCOUNT",
  "INITIALIZE_ACCOUNT",
  "LOAN",
  "REPAY_LOAN",
  "ADD_TO_POOL",
  "REMOVE_FROM_POOL",
];

export const TRANSACTION_SOURCES = [
  "MAGIC_EDEN",
  "TENSOR",
  "OPENSEA",
  "SOLANART",
  "HYPERSPACE",
  "JUPITER",
  "RAYDIUM",
  "ORCA",
  "MARINADE",
  "METEORA",
  "PUMP_FUN",
  "PHOENIX",
  "DRIFT",
  "MARGINFI",
  "METAPLEX",
  "CANDY_MACHINE_V3",
  "BUBBLEGUM",
  "SYSTEM_PROGRAM",
  "SOLANA_PROGRAM_LIBRARY",
];
