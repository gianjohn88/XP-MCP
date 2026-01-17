/**
 * Example: Place order on Bybit
 * 
 * WARNING: This example shows the order flow but requires real API keys.
 * Use testnet for testing: BYBIT_TESTNET=true
 */

import crypto from 'crypto';

const API_URL = process.env.BYBIT_TESTNET === 'true'
  ? 'https://api-testnet.bybit.com'
  : 'https://api.bybit.com';

const API_KEY = process.env.BYBIT_API_KEY;
const SECRET_KEY = process.env.BYBIT_SECRET_KEY;

function sign(timestamp: string, recvWindow: string, params: string): string {
  if (!SECRET_KEY || !API_KEY) throw new Error('API keys required');
  const preSign = timestamp + API_KEY + recvWindow + params;
  return crypto.createHmac('sha256', SECRET_KEY).update(preSign).digest('hex');
}

interface OrderResponse {
  retCode: number;
  retMsg: string;
  result: {
    orderId: string;
    orderLinkId: string;
  };
}

async function createOrder(params: {
  category: string;
  symbol: string;
  side: string;
  orderType: string;
  qty: string;
  price?: string;
}): Promise<OrderResponse> {
  if (!API_KEY || !SECRET_KEY) throw new Error('API keys required');

  const timestamp = Date.now().toString();
  const recvWindow = '5000';
  const body = JSON.stringify(params);
  const signature = sign(timestamp, recvWindow, body);

  const response = await fetch(`${API_URL}/v5/order/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-BAPI-API-KEY': API_KEY,
      'X-BAPI-TIMESTAMP': timestamp,
      'X-BAPI-RECV-WINDOW': recvWindow,
      'X-BAPI-SIGN': signature,
    },
    body,
  });

  return response.json();
}

async function main() {
  if (!API_KEY || !SECRET_KEY) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📝 Bybit Order Example');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  API keys not set. This example shows the order flow.\n');
    
    console.log('To place real orders:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Set environment variables:');
    console.log('   export BYBIT_API_KEY=your_key');
    console.log('   export BYBIT_SECRET_KEY=your_secret');
    console.log('   export BYBIT_TESTNET=true  # For testing');
    console.log('');
    console.log('2. Run this script again');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('Example order structure:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(JSON.stringify({
      category: 'linear',
      symbol: 'BTCUSDT',
      side: 'Buy',
      orderType: 'Limit',
      qty: '0.001',
      price: '50000',
      timeInForce: 'GTC',
    }, null, 2));
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📝 Placing Bybit Order');
  console.log('═══════════════════════════════════════════════════════════\n');

  const result = await createOrder({
    category: 'linear',
    symbol: 'BTCUSDT',
    side: 'Buy',
    orderType: 'Limit',
    qty: '0.001',
    price: '50000',
  });

  if (result.retCode === 0) {
    console.log('Order Placed:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(`  Order ID:  ${result.result.orderId}`);
    console.log(`  Status:    Success`);
    console.log('───────────────────────────────────────────────────────────\n');
  } else {
    console.log(`Error: ${result.retMsg}`);
  }

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
