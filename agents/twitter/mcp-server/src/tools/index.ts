export const TOOLS = [
  { name: "twitter_post_tweet", description: "Post a tweet.", inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] } },
  { name: "twitter_get_tweet", description: "Get tweet by ID.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "twitter_delete_tweet", description: "Delete a tweet.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "twitter_search_tweets", description: "Search tweets.", inputSchema: { type: "object", properties: { query: { type: "string" }, max_results: { type: "number" } }, required: ["query"] } },
  { name: "twitter_get_user", description: "Get user by ID.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "twitter_get_user_by_username", description: "Get user by username.", inputSchema: { type: "object", properties: { username: { type: "string" } }, required: ["username"] } },
  { name: "twitter_get_user_tweets", description: "Get user's tweets.", inputSchema: { type: "object", properties: { user_id: { type: "string" }, max_results: { type: "number" } }, required: ["user_id"] } },
  { name: "twitter_get_followers", description: "Get user's followers.", inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] } },
  { name: "twitter_get_following", description: "Get who user follows.", inputSchema: { type: "object", properties: { user_id: { type: "string" } }, required: ["user_id"] } },
  { name: "twitter_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
