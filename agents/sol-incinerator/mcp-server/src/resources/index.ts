/**
 * MCP Resource Definitions for Sol Incinerator
 */

export const RESOURCES = [
  {
    uri: "incinerator://info",
    name: "Sol Incinerator Info",
    description: "Information about Sol Incinerator API",
    mimeType: "application/json",
  },
  {
    uri: "incinerator://asset-types",
    name: "Supported Asset Types",
    description: "List of supported asset types for burning",
    mimeType: "application/json",
  },
  {
    uri: "incinerator://rent-values",
    name: "Common Rent Values",
    description: "Typical rent values for different account types",
    mimeType: "application/json",
  },
];

export const ASSET_TYPES = {
  supported: [
    { type: "SPL Token", description: "Standard fungible tokens", supported: true },
    { type: "Token-2022", description: "Token extensions", supported: true },
    { type: "NFT", description: "Metaplex standard NFTs", supported: true },
    { type: "pNFT", description: "Programmable NFTs", supported: true },
    { type: "Edition", description: "NFT editions", supported: true },
  ],
  unsupported: [
    { type: "cNFT", description: "Compressed NFTs (Bubblegum)", supported: false },
    { type: "OCP", description: "Magiceden Open Creator Protocol", supported: false },
  ],
};

export const RENT_VALUES = {
  tokenAccount: {
    name: "Token Account",
    rent: 0.00203,
    description: "Standard SPL token account",
  },
  mintAccount: {
    name: "Mint Account",
    rent: 0.00145,
    description: "Token mint account",
  },
  metadataAccount: {
    name: "Metadata Account",
    rent: 0.00561,
    description: "Metaplex metadata account",
  },
  masterEdition: {
    name: "Master Edition",
    rent: 0.00168,
    description: "NFT master edition account",
  },
};
