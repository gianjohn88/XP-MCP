export const TOOLS = [
  { name: "pinata_pin_json", description: "Pin JSON to IPFS.", inputSchema: { type: "object", properties: { content: { type: "object" }, name: { type: "string" } }, required: ["content"] } },
  { name: "pinata_unpin", description: "Unpin content.", inputSchema: { type: "object", properties: { cid: { type: "string" } }, required: ["cid"] } },
  { name: "pinata_list_pins", description: "List pinned content.", inputSchema: { type: "object", properties: { status: { type: "string" }, pageLimit: { type: "number" } } } },
  { name: "pinata_get_pin", description: "Get pin details.", inputSchema: { type: "object", properties: { cid: { type: "string" } }, required: ["cid"] } },
  { name: "pinata_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
