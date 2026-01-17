export const TOOLS = [
  { name: "stripe_create_payment_intent", description: "Create payment intent.", inputSchema: { type: "object", properties: { amount: { type: "number" }, currency: { type: "string" } }, required: ["amount"] } },
  { name: "stripe_get_payment_intent", description: "Get payment intent.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "stripe_create_customer", description: "Create customer.", inputSchema: { type: "object", properties: { email: { type: "string" }, name: { type: "string" } }, required: ["email"] } },
  { name: "stripe_get_customer", description: "Get customer.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "stripe_list_customers", description: "List customers.", inputSchema: { type: "object", properties: { limit: { type: "number" } } } },
  { name: "stripe_create_subscription", description: "Create subscription.", inputSchema: { type: "object", properties: { customerId: { type: "string" }, priceId: { type: "string" } }, required: ["customerId", "priceId"] } },
  { name: "stripe_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
