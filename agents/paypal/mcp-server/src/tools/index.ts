export const TOOLS = [
  { name: "paypal_create_order", description: "Create payment order.", inputSchema: { type: "object", properties: { amount: { type: "string" }, currency: { type: "string" } }, required: ["amount"] } },
  { name: "paypal_capture_order", description: "Capture payment.", inputSchema: { type: "object", properties: { orderId: { type: "string" } }, required: ["orderId"] } },
  { name: "paypal_get_order", description: "Get order details.", inputSchema: { type: "object", properties: { orderId: { type: "string" } }, required: ["orderId"] } },
  { name: "paypal_create_payout", description: "Send payout.", inputSchema: { type: "object", properties: { email: { type: "string" }, amount: { type: "string" }, currency: { type: "string" } }, required: ["email", "amount"] } },
  { name: "paypal_get_payout", description: "Get payout details.", inputSchema: { type: "object", properties: { payoutBatchId: { type: "string" } }, required: ["payoutBatchId"] } },
  { name: "paypal_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
