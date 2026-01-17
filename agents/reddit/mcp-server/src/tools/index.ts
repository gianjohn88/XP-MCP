export const TOOLS = [
  { name: "reddit_get_subreddit", description: "Get subreddit info.", inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] } },
  { name: "reddit_get_posts", description: "Get posts from subreddit.", inputSchema: { type: "object", properties: { subreddit: { type: "string" }, sort: { type: "string" }, limit: { type: "number" } }, required: ["subreddit"] } },
  { name: "reddit_get_post", description: "Get post details.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "reddit_get_comments", description: "Get post comments.", inputSchema: { type: "object", properties: { post_id: { type: "string" } }, required: ["post_id"] } },
  { name: "reddit_search", description: "Search Reddit.", inputSchema: { type: "object", properties: { query: { type: "string" }, limit: { type: "number" } }, required: ["query"] } },
  { name: "reddit_get_user", description: "Get user profile.", inputSchema: { type: "object", properties: { username: { type: "string" } }, required: ["username"] } },
  { name: "reddit_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
