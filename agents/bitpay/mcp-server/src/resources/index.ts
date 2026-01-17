/**
 * MCP Resource Definitions for BitPay
 */

export const RESOURCES = [
  {
    uri: "bitpay://info",
    name: "BitPay API Info",
    description: "Information about BitPay API",
    mimeType: "application/json",
  },
  {
    uri: "bitpay://invoice-statuses",
    name: "Invoice Statuses",
    description: "Invoice status reference",
    mimeType: "application/json",
  },
];

export const INVOICE_STATUSES = {
  new: {
    description: "Invoice created, awaiting payment",
    final: false,
  },
  paid: {
    description: "Payment received, awaiting confirmations",
    final: false,
  },
  confirmed: {
    description: "Payment confirmed (configurable confirmations)",
    final: false,
  },
  complete: {
    description: "Payment complete, settled",
    final: true,
  },
  expired: {
    description: "Invoice expired without payment",
    final: true,
  },
  invalid: {
    description: "Payment invalid (underpaid, etc.)",
    final: true,
  },
};
