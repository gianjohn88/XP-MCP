/**
 * MCP Resource Definitions
 * 
 * Resources that can be read by MCP clients.
 */

export const RESOURCES = [
  {
    uri: "polymarket://markets",
    name: "Open Markets",
    description: "List of all open prediction markets",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://events",
    name: "Events",
    description: "List of market events",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://categories",
    name: "Categories",
    description: "List of market categories",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://tags",
    name: "Tags",
    description: "List of market tags",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://docs",
    name: "API Documentation",
    description: "Polymarket API documentation and reference",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://docs/authentication",
    name: "Authentication Guide",
    description: "How to authenticate with Polymarket APIs",
    mimeType: "application/json",
  },
  {
    uri: "polymarket://docs/rateLimits",
    name: "Rate Limits",
    description: "API rate limit information",
    mimeType: "application/json",
  },
];
