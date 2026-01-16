/**
 * MCP Resource Definitions for Vanish
 */

export const RESOURCES = [
  {
    uri: "vanish://info",
    name: "Vanish API Info",
    description: "Information about Vanish privacy trading API",
    mimeType: "application/json",
  },
  {
    uri: "vanish://flows",
    name: "Trading Flows",
    description: "Explanation of deposit, trade, and withdrawal flows",
    mimeType: "application/json",
  },
];

export const TRADING_FLOWS = {
  deposit: {
    name: "Deposit Flow",
    steps: [
      "1. Get deposit address for token",
      "2. Send tokens to deposit address (on-chain)",
      "3. Wait for confirmation",
      "4. Call commit to finalize",
    ],
  },
  trade: {
    name: "Trade Flow",
    steps: [
      "1. Get one-time wallet",
      "2. Build swap transaction with one-time wallet",
      "3. Create trade with swap transaction",
      "4. Execute (Jito bundle or standard tx)",
      "5. Call commit to finalize",
    ],
  },
  withdraw: {
    name: "Withdrawal Flow",
    steps: [
      "1. Create withdrawal request",
      "2. Sign and submit transaction",
      "3. Call commit to finalize",
    ],
  },
};
