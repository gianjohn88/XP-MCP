/**
 * MCP Tool Definitions for BitPay
 */

export const TOOLS = [
  // ========== Invoices ==========
  {
    name: "bitpay_create_invoice",
    description: "Create a payment invoice.",
    inputSchema: {
      type: "object",
      properties: {
        price: { type: "number", description: "Invoice amount" },
        currency: { type: "string", description: "Currency code (e.g., USD, EUR)" },
        orderId: { type: "string", description: "Your order ID" },
        itemDesc: { type: "string", description: "Item description" },
        notificationURL: { type: "string", description: "Webhook URL for status updates" },
        redirectURL: { type: "string", description: "URL to redirect after payment" },
        buyerEmail: { type: "string", description: "Buyer's email address" },
        buyerName: { type: "string", description: "Buyer's name" },
      },
      required: ["price", "currency"],
    },
  },
  {
    name: "bitpay_get_invoice",
    description: "Get invoice details by ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Invoice ID" },
      },
      required: ["id"],
    },
  },
  {
    name: "bitpay_get_invoices",
    description: "List invoices with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        dateStart: { type: "string", description: "Start date (YYYY-MM-DD)" },
        dateEnd: { type: "string", description: "End date (YYYY-MM-DD)" },
        status: { type: "string", enum: ["new", "paid", "confirmed", "complete", "expired", "invalid"], description: "Filter by status" },
        orderId: { type: "string", description: "Filter by order ID" },
        limit: { type: "number", description: "Results limit" },
        offset: { type: "number", description: "Results offset" },
      },
    },
  },

  // ========== Payouts ==========
  {
    name: "bitpay_create_payout",
    description: "Create a payout to send crypto.",
    inputSchema: {
      type: "object",
      properties: {
        amount: { type: "number", description: "Payout amount" },
        currency: { type: "string", description: "Payout currency" },
        ledgerCurrency: { type: "string", description: "Ledger currency" },
        recipientId: { type: "string", description: "Recipient ID" },
        email: { type: "string", description: "Recipient email" },
        reference: { type: "string", description: "Your reference" },
        notificationURL: { type: "string", description: "Webhook URL" },
      },
      required: ["amount", "currency", "ledgerCurrency", "recipientId", "email"],
    },
  },
  {
    name: "bitpay_get_payout",
    description: "Get payout details by ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Payout ID" },
      },
      required: ["id"],
    },
  },
  {
    name: "bitpay_get_payouts",
    description: "List payouts with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        startDate: { type: "string", description: "Start date" },
        endDate: { type: "string", description: "End date" },
        status: { type: "string", enum: ["new", "funded", "processing", "complete", "cancelled"], description: "Filter by status" },
        limit: { type: "number", description: "Results limit" },
      },
    },
  },
  {
    name: "bitpay_cancel_payout",
    description: "Cancel a payout.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Payout ID to cancel" },
      },
      required: ["id"],
    },
  },

  // ========== Bills ==========
  {
    name: "bitpay_create_bill",
    description: "Create a bill for payment.",
    inputSchema: {
      type: "object",
      properties: {
        number: { type: "string", description: "Bill number" },
        name: { type: "string", description: "Customer name" },
        email: { type: "string", description: "Customer email" },
        currency: { type: "string", description: "Currency code" },
        dueDate: { type: "string", description: "Due date (YYYY-MM-DD)" },
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              description: { type: "string" },
              price: { type: "number" },
              quantity: { type: "number" },
            },
          },
          description: "Bill line items",
        },
      },
      required: ["number", "name", "currency", "dueDate", "items"],
    },
  },
  {
    name: "bitpay_get_bill",
    description: "Get bill details by ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Bill ID" },
      },
      required: ["id"],
    },
  },
  {
    name: "bitpay_get_bills",
    description: "List bills with optional filters.",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["draft", "sent", "new", "paid", "complete"], description: "Filter by status" },
      },
    },
  },

  // ========== Rates ==========
  {
    name: "bitpay_get_rates",
    description: "Get exchange rates.",
    inputSchema: {
      type: "object",
      properties: {
        baseCurrency: { type: "string", description: "Base currency (e.g., BTC)" },
      },
    },
  },
  {
    name: "bitpay_get_rate",
    description: "Get specific exchange rate.",
    inputSchema: {
      type: "object",
      properties: {
        baseCurrency: { type: "string", description: "Base currency (e.g., BTC)" },
        currency: { type: "string", description: "Target currency (e.g., USD)" },
      },
      required: ["baseCurrency", "currency"],
    },
  },

  // ========== Ledger ==========
  {
    name: "bitpay_get_ledger",
    description: "Get ledger entries.",
    inputSchema: {
      type: "object",
      properties: {
        currency: { type: "string", description: "Ledger currency" },
        startDate: { type: "string", description: "Start date" },
        endDate: { type: "string", description: "End date" },
      },
      required: ["currency"],
    },
  },

  // ========== Settlements ==========
  {
    name: "bitpay_get_settlements",
    description: "List settlements.",
    inputSchema: {
      type: "object",
      properties: {
        startDate: { type: "string", description: "Start date" },
        endDate: { type: "string", description: "End date" },
        status: { type: "string", enum: ["new", "processing", "complete"], description: "Filter by status" },
        limit: { type: "number", description: "Results limit" },
      },
    },
  },
  {
    name: "bitpay_get_settlement",
    description: "Get settlement details by ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Settlement ID" },
      },
      required: ["id"],
    },
  },

  // ========== Utility ==========
  {
    name: "bitpay_get_currencies",
    description: "Get supported currencies.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "bitpay_health_check",
    description: "Check BitPay API health.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];
