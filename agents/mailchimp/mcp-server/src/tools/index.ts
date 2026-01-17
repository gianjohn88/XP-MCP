export const TOOLS = [
  { name: "mailchimp_get_lists", description: "Get audiences.", inputSchema: { type: "object", properties: {} } },
  { name: "mailchimp_get_list_members", description: "Get subscribers.", inputSchema: { type: "object", properties: { listId: { type: "string" }, count: { type: "number" } }, required: ["listId"] } },
  { name: "mailchimp_add_member", description: "Add subscriber.", inputSchema: { type: "object", properties: { listId: { type: "string" }, email: { type: "string" }, status: { type: "string" } }, required: ["listId", "email"] } },
  { name: "mailchimp_update_member", description: "Update subscriber.", inputSchema: { type: "object", properties: { listId: { type: "string" }, email: { type: "string" }, data: { type: "object" } }, required: ["listId", "email", "data"] } },
  { name: "mailchimp_get_campaigns", description: "Get campaigns.", inputSchema: { type: "object", properties: { count: { type: "number" } } } },
  { name: "mailchimp_create_campaign", description: "Create campaign.", inputSchema: { type: "object", properties: { listId: { type: "string" }, subject: { type: "string" }, fromName: { type: "string" }, replyTo: { type: "string" } }, required: ["listId", "subject", "fromName", "replyTo"] } },
  { name: "mailchimp_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
