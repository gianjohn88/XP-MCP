/**
 * MCP Resource Definitions for Coinbase Exchange
 */

export const RESOURCES = [
  {
    uri: "coinbase://info",
    name: "Coinbase Exchange API Info",
    description: "Information about Coinbase Exchange API",
    mimeType: "application/json",
  },
  {
    uri: "coinbase://order-types",
    name: "Order Types",
    description: "Explanation of different order types",
    mimeType: "application/json",
  },
];

export const ORDER_TYPES = {
  limit: {
    name: "Limit Order",
    description: "Order at a specific price",
    required: ["price", "size"],
    features: ["Price control", "May not fill immediately"],
  },
  market: {
    name: "Market Order",
    description: "Order at best available price",
    required: ["size or funds"],
    features: ["Immediate execution", "Price may vary"],
  },
  stop: {
    name: "Stop Order",
    description: "Order triggered at stop price",
    required: ["stop_price", "price or size"],
    features: ["Risk management", "Conditional execution"],
  },
};

export const TIME_IN_FORCE = {
  GTC: {
    name: "Good Till Cancelled",
    description: "Order remains until filled or cancelled",
  },
  GTT: {
    name: "Good Till Time",
    description: "Order remains until specified time",
  },
  IOC: {
    name: "Immediate Or Cancel",
    description: "Fill immediately or cancel unfilled portion",
  },
  FOK: {
    name: "Fill Or Kill",
    description: "Fill entire order immediately or cancel",
  },
};
