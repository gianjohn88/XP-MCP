/**
 * MCP Resource Definitions for Binance
 */

export const RESOURCES = [
  {
    uri: "binance://info",
    name: "Binance API Info",
    description: "Information about Binance API",
    mimeType: "application/json",
  },
  {
    uri: "binance://order-types",
    name: "Order Types",
    description: "Explanation of different order types",
    mimeType: "application/json",
  },
];

export const ORDER_TYPES = {
  LIMIT: {
    name: "Limit Order",
    description: "Buy/sell at a specific price or better",
    requiredParams: ["quantity", "price", "timeInForce"],
  },
  MARKET: {
    name: "Market Order",
    description: "Buy/sell immediately at current market price",
    requiredParams: ["quantity or quoteOrderQty"],
  },
  STOP_LOSS: {
    name: "Stop Loss",
    description: "Market order triggered when price reaches stopPrice",
    requiredParams: ["quantity", "stopPrice"],
  },
  STOP_LOSS_LIMIT: {
    name: "Stop Loss Limit",
    description: "Limit order triggered when price reaches stopPrice",
    requiredParams: ["quantity", "price", "stopPrice", "timeInForce"],
  },
  TAKE_PROFIT: {
    name: "Take Profit",
    description: "Market order triggered when price reaches stopPrice",
    requiredParams: ["quantity", "stopPrice"],
  },
  TAKE_PROFIT_LIMIT: {
    name: "Take Profit Limit",
    description: "Limit order triggered when price reaches stopPrice",
    requiredParams: ["quantity", "price", "stopPrice", "timeInForce"],
  },
  LIMIT_MAKER: {
    name: "Limit Maker",
    description: "Limit order that will be rejected if it would immediately match",
    requiredParams: ["quantity", "price"],
  },
};
