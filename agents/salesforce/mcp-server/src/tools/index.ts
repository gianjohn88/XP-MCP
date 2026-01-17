export const TOOLS = [
  { name: "sf_query", description: "Execute SOQL query.", inputSchema: { type: "object", properties: { soql: { type: "string" } }, required: ["soql"] } },
  { name: "sf_search", description: "Execute SOSL search.", inputSchema: { type: "object", properties: { sosl: { type: "string" } }, required: ["sosl"] } },
  { name: "sf_get_record", description: "Get record by ID.", inputSchema: { type: "object", properties: { sobject: { type: "string" }, id: { type: "string" } }, required: ["sobject", "id"] } },
  { name: "sf_create_record", description: "Create record.", inputSchema: { type: "object", properties: { sobject: { type: "string" }, data: { type: "object" } }, required: ["sobject", "data"] } },
  { name: "sf_update_record", description: "Update record.", inputSchema: { type: "object", properties: { sobject: { type: "string" }, id: { type: "string" }, data: { type: "object" } }, required: ["sobject", "id", "data"] } },
  { name: "sf_delete_record", description: "Delete record.", inputSchema: { type: "object", properties: { sobject: { type: "string" }, id: { type: "string" } }, required: ["sobject", "id"] } },
  { name: "sf_describe", description: "Describe sObject.", inputSchema: { type: "object", properties: { sobject: { type: "string" } }, required: ["sobject"] } },
  { name: "sf_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
