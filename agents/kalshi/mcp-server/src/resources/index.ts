/**
 * MCP Resource Definitions for Kalshi
 */

export const RESOURCES = [
  {
    uri: "kalshi://info",
    name: "Kalshi API Info",
    description: "Information about Kalshi API",
    mimeType: "application/json",
  },
  {
    uri: "kalshi://order-types",
    name: "Order Types",
    description: "Order type reference",
    mimeType: "application/json",
  },
];

export const ORDER_TYPES = {
  limit: {
    description: "Execute at specified price or better",
    requires_price: true,
  },
  market: {
    description: "Execute immediately at best available price",
    requires_price: false,
  },
};

export const ORDER_ACTIONS = {
  buy: {
    description: "Buy contracts (open long or close short)",
  },
  sell: {
    description: "Sell contracts (open short or close long)",
  },
};

export const ORDER_SIDES = {
  yes: {
    description: "Bet on Yes outcome",
  },
  no: {
    description: "Bet on No outcome",
  },
};
