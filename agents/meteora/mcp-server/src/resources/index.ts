/**
 * MCP Resource Definitions for Meteora
 */

export const RESOURCES = [
  {
    uri: "meteora://info",
    name: "Meteora DLMM Info",
    description: "Information about Meteora DLMM API",
    mimeType: "application/json",
  },
  {
    uri: "meteora://liquidity-shapes",
    name: "Liquidity Shapes",
    description: "Explanation of different liquidity shapes",
    mimeType: "application/json",
  },
];

export const LIQUIDITY_SHAPES = {
  spot: {
    name: "Spot",
    description: "Uniform distribution across price range",
    features: [
      "Equal liquidity in all bins",
      "Best for stable pairs",
      "Lower capital efficiency",
      "Simpler to manage",
    ],
  },
  curve: {
    name: "Curve",
    description: "Bell curve distribution around current price",
    features: [
      "More liquidity near current price",
      "Better for volatile pairs",
      "Higher capital efficiency",
      "Requires rebalancing",
    ],
  },
  bidAsk: {
    name: "Bid-Ask",
    description: "Concentrated at price range edges",
    features: [
      "Market making strategy",
      "Profits from spread",
      "Higher risk",
      "Active management needed",
    ],
  },
};
