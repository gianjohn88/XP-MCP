export const TOOLS = [
  { name: "discord_send_message", description: "Send a message to a channel.", inputSchema: { type: "object", properties: { channel_id: { type: "string" }, content: { type: "string" } }, required: ["channel_id", "content"] } },
  { name: "discord_get_channel", description: "Get channel info.", inputSchema: { type: "object", properties: { channel_id: { type: "string" } }, required: ["channel_id"] } },
  { name: "discord_get_guild", description: "Get server info.", inputSchema: { type: "object", properties: { guild_id: { type: "string" } }, required: ["guild_id"] } },
  { name: "discord_get_user", description: "Get user info.", inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] } },
  { name: "discord_get_messages", description: "Get channel messages.", inputSchema: { type: "object", properties: { channel_id: { type: "string" }, limit: { type: "number" } }, required: ["channel_id"] } },
  { name: "discord_delete_message", description: "Delete a message.", inputSchema: { type: "object", properties: { channel_id: { type: "string" }, message_id: { type: "string" } }, required: ["channel_id", "message_id"] } },
  { name: "discord_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
