/**
 * MCP Resource Definitions for Hyperliquid
 */

export const RESOURCES = [
  {
    uri: "hyperliquid://info",
    name: "Hyperliquid API Info",
    description: "Information about Hyperliquid API",
    mimeType: "application/json",
  },
  {
    uri: "hyperliquid://order-types",
    name: "Order Types",
    description: "Explanation of different order types",
    mimeType: "application/json",
  },
];

export const ORDER_TYPES = {
  limit: {
    name: "Limit Order",
    description: "Order at a specific price",
    tif: {
      Gtc: "Good Till Cancelled - remains until filled or cancelled",
      Ioc: "Immediate Or Cancel - fill immediately or cancel",
      Alo: "Add Liquidity Only - post-only maker order",
    },
  },
  trigger: {
    name: "Trigger Order",
    description: "Order triggered at a price",
    types: {
      tp: "Take Profit - triggers when price reaches target",
      sl: "Stop Loss - triggers when price reaches stop",
    },
  },
};

export const MARGIN_MODES = {
  cross: {
    name: "Cross Margin",
    description: "Shared margin across all positions",
    features: ["Higher capital efficiency", "Shared liquidation risk"],
  },
  isolated: {
    name: "Isolated Margin",
    description: "Margin isolated per position",
    features: ["Limited risk per position", "Independent liquidation"],
  },
};
