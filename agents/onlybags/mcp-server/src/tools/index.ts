export const TOOLS = [
  { name: "onlybags_get_portfolios", description: "List portfolios.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "onlybags_get_portfolio", description: "Get portfolio details.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "onlybags_get_portfolio_history", description: "Get portfolio history.", inputSchema: { type: "object", properties: { id: { type: "string" }, period: { type: "string" } }, required: ["id"] } },
  { name: "onlybags_get_traders", description: "List traders.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "onlybags_get_trader", description: "Get trader profile.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "onlybags_get_leaderboard", description: "Get leaderboard.", inputSchema: { type: "object", properties: { period: { type: "string" }, limit: { type: "number" } } } },
  { name: "onlybags_get_trades", description: "Get recent trades.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "onlybags_get_positions", description: "Get positions.", inputSchema: { type: "object", properties: {} } },
  { name: "onlybags_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
