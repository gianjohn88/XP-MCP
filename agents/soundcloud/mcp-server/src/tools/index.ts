export const TOOLS = [
  { name: "soundcloud_get_track", description: "Get track info.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "soundcloud_search_tracks", description: "Search tracks.", inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "number" } }, required: ["query"] } },
  { name: "soundcloud_get_user", description: "Get user profile.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "soundcloud_get_playlists", description: "Get user playlists.", inputSchema: { type: "object", properties: { userId: { type: "string" } }, required: ["userId"] } },
  { name: "soundcloud_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
