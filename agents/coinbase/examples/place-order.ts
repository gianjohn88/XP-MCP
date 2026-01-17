/**
 * Example: Place order on Coinbase Exchange
 * 
 * WARNING: This example shows the order flow but requires real API keys.
 * Use sandbox for testing: COINBASE_SANDBOX=true
 */

import crypto from 'crypto';

const API_URL = process.env.COINBASE_SANDBOX === 'true'
  ? 'https://api-public.sandbox.exchange.coinbase.com'
  : 'https://api.exchange.coinbase.com';

const API_KEY = process.env.COINBASE_API_KEY;
const API_SECRET = process.env.COINBASE_API_SECRET;
const PASSPHRASE = process.env.COINBASE_PASSPHRASE;

function sign(timestamp: string, method: string, path: string, body: string): string {
  if (!API_SECRET) throw new Error('API secret required');
  const prehash = timestamp + method + path + body;
  const key = Buffer.from(API_SECRET, 'base64');
  return crypto.createHmac('sha256', key).update(prehash).digest('base64');
}

interface Order {
  id: string;
  product_id: string;
  side: string;
  type: string;
  size: string;
  price: string;
  status: string;
}

async function createOrder(params: {
  product_id: string;
  side: string;
  type: string;
  size?: string;
  price?: string;
}): Promise<Order> {
  if (!API_KEY || !API_SECRET || !PASSPHRASE) {
    throw new Error('API credentials required');
  }

  const timestamp = (Date.now() / 1000).toString();
  const body = JSON.stringify(params);
  const path = '/orders';
  const signature = sign(timestamp, 'POST', path, body);

  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'CB-ACCESS-KEY': API_KEY,
      'CB-ACCESS-SIGN': signature,
      'CB-ACCESS-TIMESTAMP': timestamp,
      'CB-ACCESS-PASSPHRASE': PASSPHRASE,
    },
    body,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Order failed');
  }

  return response.json();
}

async function main() {
  if (!API_KEY || !API_SECRET || !PASSPHRASE) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📝 Coinbase Exchange Order Example');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  API credentials not set. This example shows the order flow.\n');
    
    console.log('To place real orders:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Set environment variables:');
    console.log('   export COINBASE_API_KEY=your_key');
    console.log('   export COINBASE_API_SECRET=your_secret');
    console.log('   export COINBASE_PASSPHRASE=your_passphrase');
    console.log('   export COINBASE_SANDBOX=true  # For testing');
    console.log('');
    console.log('2. Run this script again');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('Example order structure:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(JSON.stringify({
      product_id: 'BTC-USD',
      side: 'buy',
      type: 'limit',
      price: '50000',
      size: '0.001',
    }, null, 2));
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📝 Placing Coinbase Exchange Order');
  console.log('═══════════════════════════════════════════════════════════\n');

  const order = await createOrder({
    product_id: 'BTC-USD',
    side: 'buy',
    type: 'limit',
    price: '50000',
    size: '0.001',
  });

  console.log('Order Placed:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Order ID:  ${order.id}`);
  console.log(`  Product:   ${order.product_id}`);
  console.log(`  Side:      ${order.side}`);
  console.log(`  Type:      ${order.type}`);
  console.log(`  Size:      ${order.size}`);
  console.log(`  Price:     $${order.price}`);
  console.log(`  Status:    ${order.status}`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
