/**
 * MCP Resource Definitions for Moonshot
 */

export const RESOURCES = [
  {
    uri: "moonshot://info",
    name: "Moonshot API Info",
    description: "Information about Moonshot/Moonit API",
    mimeType: "application/json",
  },
  {
    uri: "moonshot://curve-types",
    name: "Curve Types",
    description: "Explanation of bonding curve types",
    mimeType: "application/json",
  },
];

export const CURVE_TYPES = {
  standard: {
    name: "Standard (Classic) Curve",
    description: "Price increases exponentially as supply increases",
    features: [
      "Exponential price growth",
      "Higher volatility",
      "Traditional bonding curve",
      "Higher potential gains",
    ],
  },
  flat: {
    name: "Flat Curve",
    description: "Price remains constant until graduation threshold",
    features: [
      "Constant price during launch",
      "Lower volatility",
      "Fair launch mechanism",
      "Price increases after graduation",
    ],
  },
};
