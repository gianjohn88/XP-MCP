export const TOOLS = [
  { name: "google_drive_list", description: "List Drive files.", inputSchema: { type: "object", properties: { pageSize: { type: "number" } } } },
  { name: "google_drive_get", description: "Get file metadata.", inputSchema: { type: "object", properties: { fileId: { type: "string" } }, required: ["fileId"] } },
  { name: "google_sheets_get", description: "Get spreadsheet data.", inputSchema: { type: "object", properties: { spreadsheetId: { type: "string" }, range: { type: "string" } }, required: ["spreadsheetId", "range"] } },
  { name: "google_sheets_update", description: "Update spreadsheet.", inputSchema: { type: "object", properties: { spreadsheetId: { type: "string" }, range: { type: "string" }, values: { type: "array" } }, required: ["spreadsheetId", "range", "values"] } },
  { name: "google_docs_get", description: "Get document.", inputSchema: { type: "object", properties: { documentId: { type: "string" } }, required: ["documentId"] } },
  { name: "google_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
