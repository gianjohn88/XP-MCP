/**
 * MCP Resource Definitions for Privacy Cash
 */

export const RESOURCES = [
  {
    uri: "privacy-cash://info",
    name: "Privacy Cash Info",
    description: "Information about Privacy Cash privacy layer",
    mimeType: "application/json",
  },
  {
    uri: "privacy-cash://supported-tokens",
    name: "Supported Tokens",
    description: "List of SPL tokens supported for private transactions",
    mimeType: "application/json",
  },
  {
    uri: "privacy-cash://privacy-tips",
    name: "Privacy Tips",
    description: "Best practices for maintaining transaction privacy",
    mimeType: "application/json",
  },
];

export const PRIVACY_TIPS = [
  {
    title: "Use Different Addresses",
    description: "Never withdraw to the same address you deposited from. This breaks the privacy link.",
  },
  {
    title: "Wait Between Transactions",
    description: "Wait at least 1 hour between deposit and withdrawal to prevent timing correlation.",
  },
  {
    title: "Vary Amounts",
    description: "Don't withdraw the exact amount you deposited. Split into multiple withdrawals.",
  },
  {
    title: "Avoid Patterns",
    description: "Don't create predictable patterns in transaction timing or amounts.",
  },
  {
    title: "Use Fresh Wallets",
    description: "Create new wallets for withdrawals to maximize privacy.",
  },
];
