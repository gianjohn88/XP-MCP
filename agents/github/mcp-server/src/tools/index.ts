export const TOOLS = [
  { name: "github_get_repo", description: "Get repository info.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" } }, required: ["owner", "repo"] } },
  { name: "github_list_repos", description: "List user repositories.", inputSchema: { type: "object", properties: { username: { type: "string" } }, required: ["username"] } },
  { name: "github_get_issues", description: "Get repository issues.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" } }, required: ["owner", "repo"] } },
  { name: "github_create_issue", description: "Create an issue.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" }, title: { type: "string" }, body: { type: "string" } }, required: ["owner", "repo", "title"] } },
  { name: "github_get_pull_requests", description: "Get pull requests.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" } }, required: ["owner", "repo"] } },
  { name: "github_create_pull_request", description: "Create a pull request.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" }, title: { type: "string" }, head: { type: "string" }, base: { type: "string" }, body: { type: "string" } }, required: ["owner", "repo", "title", "head", "base"] } },
  { name: "github_get_user", description: "Get user info.", inputSchema: { type: "object", properties: { username: { type: "string" } }, required: ["username"] } },
  { name: "github_search_repos", description: "Search repositories.", inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] } },
  { name: "github_get_contents", description: "Get file contents.", inputSchema: { type: "object", properties: { owner: { type: "string" }, repo: { type: "string" }, path: { type: "string" } }, required: ["owner", "repo", "path"] } },
  { name: "github_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
