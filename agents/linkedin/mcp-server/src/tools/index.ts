export const TOOLS = [
  { name: "linkedin_get_profile", description: "Get authenticated user profile.", inputSchema: { type: "object", properties: {} } },
  { name: "linkedin_get_connections", description: "Get user connections.", inputSchema: { type: "object", properties: {} } },
  { name: "linkedin_get_organization", description: "Get organization info.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "linkedin_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
