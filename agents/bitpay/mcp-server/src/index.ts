#!/usr/bin/env node
/**
 * BitPay MCP Server
 * 
 * Cryptocurrency payment processing.
 * Reference: https://developer.bitpay.com/docs/getting-started
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { BitPayClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES, INVOICE_STATUSES } from "./resources/index.js";

// ============ Configuration ============

const apiToken = process.env.BITPAY_API_TOKEN;
const testnet = process.env.BITPAY_TESTNET === 'true';

if (!apiToken) {
  console.error("Warning: BITPAY_API_TOKEN not set. Some operations will fail.");
}

// ============ Initialize Client ============

const client = new BitPayClient(apiToken || '', testnet);

// ============ MCP Server ============

const server = new Server(
  {
    name: "bitpay-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

// ============ Tool Handlers ============

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: TOOLS };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    const result = await routeToolCall(name, args || {});

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: message,
              tool: name,
              timestamp: new Date().toISOString(),
            },
            null,
            2
          ),
        },
      ],
      isError: true,
    };
  }
});

// ============ Resource Handlers ============

server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return { resources: RESOURCES };
});

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  const content = await handleResourceRequest(uri);

  return {
    contents: [
      {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(content, null, 2),
      },
    ],
  };
});

// ============ Tool Router ============

async function routeToolCall(
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  switch (name) {
    // ========== Invoices ==========
    case "bitpay_create_invoice":
      return client.createInvoice({
        price: args.price as number,
        currency: args.currency as string,
        orderId: args.orderId as string | undefined,
        itemDesc: args.itemDesc as string | undefined,
        notificationURL: args.notificationURL as string | undefined,
        redirectURL: args.redirectURL as string | undefined,
        buyer: args.buyerEmail || args.buyerName ? {
          email: args.buyerEmail as string | undefined,
          name: args.buyerName as string | undefined,
        } : undefined,
      });

    case "bitpay_get_invoice":
      return client.getInvoice(args.id as string);

    case "bitpay_get_invoices":
      return client.getInvoices(args as Parameters<typeof client.getInvoices>[0]);

    // ========== Payouts ==========
    case "bitpay_create_payout":
      return client.createPayout(args as Parameters<typeof client.createPayout>[0]);

    case "bitpay_get_payout":
      return client.getPayout(args.id as string);

    case "bitpay_get_payouts":
      return client.getPayouts(args as Parameters<typeof client.getPayouts>[0]);

    case "bitpay_cancel_payout":
      return client.cancelPayout(args.id as string);

    // ========== Bills ==========
    case "bitpay_create_bill":
      return client.createBill(args as Parameters<typeof client.createBill>[0]);

    case "bitpay_get_bill":
      return client.getBill(args.id as string);

    case "bitpay_get_bills":
      return client.getBills(args as Parameters<typeof client.getBills>[0]);

    // ========== Rates ==========
    case "bitpay_get_rates":
      return client.getRates(args.baseCurrency as string | undefined);

    case "bitpay_get_rate":
      return client.getRate(args.baseCurrency as string, args.currency as string);

    // ========== Ledger ==========
    case "bitpay_get_ledger":
      return client.getLedger(args as Parameters<typeof client.getLedger>[0]);

    // ========== Settlements ==========
    case "bitpay_get_settlements":
      return client.getSettlements(args as Parameters<typeof client.getSettlements>[0]);

    case "bitpay_get_settlement":
      return client.getSettlement(args.id as string);

    // ========== Utility ==========
    case "bitpay_get_currencies":
      return client.getCurrencies();

    case "bitpay_health_check":
      return client.healthCheck();

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

// ============ Resource Router ============

async function handleResourceRequest(uri: string): Promise<unknown> {
  switch (uri) {
    case "bitpay://info":
      return {
        name: "BitPay API",
        description: "Cryptocurrency payment processing",
        features: [
          "Accept crypto payments via invoices",
          "Send crypto payouts",
          "Create and manage bills",
          "Exchange rate data",
          "Settlement tracking",
        ],
        endpoints: {
          production: "https://bitpay.com",
          test: "https://test.bitpay.com",
        },
        documentation: "https://developer.bitpay.com/docs/getting-started",
      };

    case "bitpay://invoice-statuses":
      return INVOICE_STATUSES;

    default:
      throw new Error(`Unknown resource: ${uri}`);
  }
}

// ============ Start Server ============

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("BitPay MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
