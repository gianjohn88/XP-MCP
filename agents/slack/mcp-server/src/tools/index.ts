export const TOOLS = [
  { name: "slack_post_message", description: "Post a message to a channel.", inputSchema: { type: "object", properties: { channel: { type: "string" }, text: { type: "string" } }, required: ["channel", "text"] } },
  { name: "slack_get_channel", description: "Get channel info.", inputSchema: { type: "object", properties: { channel: { type: "string" } }, required: ["channel"] } },
  { name: "slack_list_channels", description: "List channels.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "slack_get_user", description: "Get user info.", inputSchema: { type: "object", properties: { user: { type: "string" } }, required: ["user"] } },
  { name: "slack_list_users", description: "List users.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "slack_get_messages", description: "Get channel history.", inputSchema: { type: "object", properties: { channel: { type: "string" }, limit: { type: "number" } }, required: ["channel"] } },
  { name: "slack_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
