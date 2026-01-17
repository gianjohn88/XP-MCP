/**
 * Example: Create a BitPay invoice
 * 
 * Requires: BITPAY_API_TOKEN environment variable
 */

const API_URL = process.env.BITPAY_TESTNET === 'true'
  ? 'https://test.bitpay.com'
  : 'https://bitpay.com';

const API_TOKEN = process.env.BITPAY_API_TOKEN;

interface Invoice {
  id: string;
  url: string;
  status: string;
  price: number;
  currency: string;
}

async function createInvoice(params: {
  price: number;
  currency: string;
  orderId?: string;
  itemDesc?: string;
}): Promise<Invoice> {
  const response = await fetch(`${API_URL}/invoices`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-accept-version': '2.0.0',
    },
    body: JSON.stringify({
      token: API_TOKEN,
      ...params,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`API error: ${JSON.stringify(error)}`);
  }

  const data = await response.json();
  return data.data;
}

async function main() {
  if (!API_TOKEN) {
    console.error('Error: BITPAY_API_TOKEN environment variable required');
    process.exit(1);
  }

  const price = parseFloat(process.argv[2] || '10');
  const currency = process.argv[3] || 'USD';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('💳 BitPay Invoice Creation');
  console.log('═══════════════════════════════════════════════════════════\n');

  console.log(`Creating invoice for ${price} ${currency}...`);
  console.log('───────────────────────────────────────────────────────────');

  const invoice = await createInvoice({
    price,
    currency,
    orderId: `order-${Date.now()}`,
    itemDesc: 'Test Invoice',
  });

  console.log(`  Invoice ID: ${invoice.id}`);
  console.log(`  Status:     ${invoice.status}`);
  console.log(`  Amount:     ${invoice.price} ${invoice.currency}`);
  console.log(`  Pay URL:    ${invoice.url}`);

  console.log('\n───────────────────────────────────────────────────────────');
  console.log('Usage: npx tsx create-invoice.ts [price] [currency]');
  console.log('Example: npx tsx create-invoice.ts 50 USD\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
