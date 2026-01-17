/**
 * Example: Place order on Binance
 * 
 * WARNING: This example shows the order flow but requires real API keys.
 * Use testnet for testing: BINANCE_TESTNET=true
 */

import crypto from 'crypto';

const API_URL = process.env.BINANCE_TESTNET === 'true'
  ? 'https://testnet.binance.vision'
  : 'https://api.binance.com';

const API_KEY = process.env.BINANCE_API_KEY;
const SECRET_KEY = process.env.BINANCE_SECRET_KEY;

function sign(queryString: string): string {
  if (!SECRET_KEY) throw new Error('SECRET_KEY required');
  return crypto.createHmac('sha256', SECRET_KEY).update(queryString).digest('hex');
}

interface OrderResponse {
  symbol: string;
  orderId: number;
  status: string;
  type: string;
  side: string;
  price: string;
  origQty: string;
  executedQty: string;
}

async function createOrder(params: {
  symbol: string;
  side: 'BUY' | 'SELL';
  type: string;
  quantity?: string;
  price?: string;
  timeInForce?: string;
}): Promise<OrderResponse> {
  if (!API_KEY) throw new Error('API_KEY required');

  const allParams: Record<string, string> = {
    ...params as unknown as Record<string, string>,
    timestamp: Date.now().toString(),
    recvWindow: '5000',
  };

  const queryString = new URLSearchParams(allParams).toString();
  allParams.signature = sign(queryString);
  const finalQuery = new URLSearchParams(allParams).toString();

  const response = await fetch(`${API_URL}/api/v3/order`, {
    method: 'POST',
    headers: {
      'X-MBX-APIKEY': API_KEY,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: finalQuery,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Order failed: ${error.msg}`);
  }

  return response.json();
}

async function main() {
  if (!API_KEY || !SECRET_KEY) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📝 Binance Order Example');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  API keys not set. This example shows the order flow.\n');
    
    console.log('To place real orders:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Set environment variables:');
    console.log('   export BINANCE_API_KEY=your_key');
    console.log('   export BINANCE_SECRET_KEY=your_secret');
    console.log('   export BINANCE_TESTNET=true  # For testing');
    console.log('');
    console.log('2. Run this script again');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('Example order structure:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(JSON.stringify({
      symbol: 'BTCUSDT',
      side: 'BUY',
      type: 'LIMIT',
      timeInForce: 'GTC',
      quantity: '0.001',
      price: '50000',
    }, null, 2));
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  // Example: Place a limit buy order
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📝 Placing Binance Order');
  console.log('═══════════════════════════════════════════════════════════\n');

  const order = await createOrder({
    symbol: 'BTCUSDT',
    side: 'BUY',
    type: 'LIMIT',
    timeInForce: 'GTC',
    quantity: '0.001',
    price: '50000',  // Set a low price so it won't fill immediately
  });

  console.log('Order Placed:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Order ID:  ${order.orderId}`);
  console.log(`  Symbol:    ${order.symbol}`);
  console.log(`  Side:      ${order.side}`);
  console.log(`  Type:      ${order.type}`);
  console.log(`  Quantity:  ${order.origQty}`);
  console.log(`  Price:     $${order.price}`);
  console.log(`  Status:    ${order.status}`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
