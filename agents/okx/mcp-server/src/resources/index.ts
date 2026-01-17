/**
 * MCP Resource Definitions for OKX
 */

export const RESOURCES = [
  {
    uri: "okx://info",
    name: "OKX API Info",
    description: "Information about OKX API",
    mimeType: "application/json",
  },
  {
    uri: "okx://inst-types",
    name: "Instrument Types",
    description: "Explanation of different instrument types",
    mimeType: "application/json",
  },
];

export const INST_TYPES = {
  SPOT: {
    name: "Spot",
    description: "Spot trading - buy and sell cryptocurrencies",
    features: ["No leverage", "Actual asset ownership"],
  },
  MARGIN: {
    name: "Margin",
    description: "Margin trading with borrowed funds",
    features: ["Up to 10x leverage", "Interest on borrowed funds"],
  },
  SWAP: {
    name: "Perpetual Swap",
    description: "Perpetual contracts with no expiry",
    features: ["Up to 125x leverage", "Funding rate", "No expiry"],
  },
  FUTURES: {
    name: "Futures",
    description: "Delivery futures with expiry date",
    features: ["Up to 125x leverage", "Settlement at expiry"],
  },
  OPTION: {
    name: "Options",
    description: "Options contracts",
    features: ["Call and put options", "Various expiries"],
  },
};

export const TRADE_MODES = {
  cash: {
    name: "Cash",
    description: "Spot trading without margin",
  },
  isolated: {
    name: "Isolated Margin",
    description: "Margin isolated per position",
  },
  cross: {
    name: "Cross Margin",
    description: "Shared margin across positions",
  },
};
