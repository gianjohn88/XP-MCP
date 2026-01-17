export const TOOLS = [
  { name: "twilio_send_sms", description: "Send SMS message.", inputSchema: { type: "object", properties: { to: { type: "string" }, from: { type: "string" }, body: { type: "string" } }, required: ["to", "from", "body"] } },
  { name: "twilio_get_message", description: "Get message details.", inputSchema: { type: "object", properties: { sid: { type: "string" } }, required: ["sid"] } },
  { name: "twilio_list_messages", description: "List messages.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "twilio_make_call", description: "Make voice call.", inputSchema: { type: "object", properties: { to: { type: "string" }, from: { type: "string" }, twiml: { type: "string" } }, required: ["to", "from", "twiml"] } },
  { name: "twilio_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
