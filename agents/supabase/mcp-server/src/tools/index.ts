export const TOOLS = [
  { name: "supabase_query", description: "Query database table.", inputSchema: { type: "object", properties: { table: { type: "string" }, select: { type: "string" }, filters: { type: "object" } }, required: ["table"] } },
  { name: "supabase_insert", description: "Insert record.", inputSchema: { type: "object", properties: { table: { type: "string" }, data: { type: "object" } }, required: ["table", "data"] } },
  { name: "supabase_update", description: "Update records.", inputSchema: { type: "object", properties: { table: { type: "string" }, data: { type: "object" }, filters: { type: "object" } }, required: ["table", "data", "filters"] } },
  { name: "supabase_delete", description: "Delete records.", inputSchema: { type: "object", properties: { table: { type: "string" }, filters: { type: "object" } }, required: ["table", "filters"] } },
  { name: "supabase_rpc", description: "Call stored procedure.", inputSchema: { type: "object", properties: { functionName: { type: "string" }, params: { type: "object" } }, required: ["functionName"] } },
  { name: "supabase_storage_list", description: "List storage files.", inputSchema: { type: "object", properties: { bucket: { type: "string" }, path: { type: "string" } }, required: ["bucket"] } },
  { name: "supabase_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
