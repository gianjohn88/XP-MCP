#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { StripeClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new StripeClient(process.env.STRIPE_SECRET_KEY || '');
const server = new Server({ name: "stripe-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "stripe_create_payment_intent": result = await client.createPaymentIntent(args?.amount as number, args?.currency as string); break;
      case "stripe_get_payment_intent": result = await client.getPaymentIntent(args?.id as string); break;
      case "stripe_create_customer": result = await client.createCustomer(args?.email as string, args?.name as string); break;
      case "stripe_get_customer": result = await client.getCustomer(args?.id as string); break;
      case "stripe_list_customers": result = await client.listCustomers(args?.limit as number); break;
      case "stripe_create_subscription": result = await client.createSubscription(args?.customerId as string, args?.priceId as string); break;
      case "stripe_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "stripe://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Stripe API", docs: "https://docs.stripe.com/api" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Stripe MCP Server running"); }
main().catch(console.error);
