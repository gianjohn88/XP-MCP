/**
 * Example: Place order on OKX
 * 
 * WARNING: This example shows the order flow but requires real API keys.
 * Use demo trading for testing: OKX_DEMO=true
 */

import crypto from 'crypto';

const API_URL = 'https://www.okx.com';

const API_KEY = process.env.OKX_API_KEY;
const SECRET_KEY = process.env.OKX_SECRET_KEY;
const PASSPHRASE = process.env.OKX_PASSPHRASE;
const DEMO = process.env.OKX_DEMO === 'true';

function sign(timestamp: string, method: string, path: string, body: string): string {
  if (!SECRET_KEY) throw new Error('Secret key required');
  const prehash = timestamp + method + path + body;
  return crypto.createHmac('sha256', SECRET_KEY).update(prehash).digest('base64');
}

interface OrderResponse {
  code: string;
  msg: string;
  data: Array<{
    ordId: string;
    clOrdId: string;
    sCode: string;
    sMsg: string;
  }>;
}

async function createOrder(params: {
  instId: string;
  tdMode: string;
  side: string;
  ordType: string;
  sz: string;
  px?: string;
}): Promise<OrderResponse> {
  if (!API_KEY || !SECRET_KEY || !PASSPHRASE) {
    throw new Error('API credentials required');
  }

  const timestamp = new Date().toISOString();
  const body = JSON.stringify(params);
  const path = '/api/v5/trade/order';
  const signature = sign(timestamp, 'POST', path, body);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'OK-ACCESS-KEY': API_KEY,
    'OK-ACCESS-SIGN': signature,
    'OK-ACCESS-TIMESTAMP': timestamp,
    'OK-ACCESS-PASSPHRASE': PASSPHRASE,
  };

  if (DEMO) {
    headers['x-simulated-trading'] = '1';
  }

  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers,
    body,
  });

  return response.json();
}

async function main() {
  if (!API_KEY || !SECRET_KEY || !PASSPHRASE) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📝 OKX Order Example');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  API credentials not set. This example shows the order flow.\n');
    
    console.log('To place real orders:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Set environment variables:');
    console.log('   export OKX_API_KEY=your_key');
    console.log('   export OKX_SECRET_KEY=your_secret');
    console.log('   export OKX_PASSPHRASE=your_passphrase');
    console.log('   export OKX_DEMO=true  # For demo trading');
    console.log('');
    console.log('2. Run this script again');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('Example order structure:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(JSON.stringify({
      instId: 'BTC-USDT',
      tdMode: 'cash',
      side: 'buy',
      ordType: 'limit',
      sz: '0.001',
      px: '50000',
    }, null, 2));
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log(`📝 Placing OKX Order ${DEMO ? '(DEMO MODE)' : ''}`);
  console.log('═══════════════════════════════════════════════════════════\n');

  const result = await createOrder({
    instId: 'BTC-USDT',
    tdMode: 'cash',
    side: 'buy',
    ordType: 'limit',
    sz: '0.001',
    px: '50000',
  });

  if (result.code === '0' && result.data.length > 0) {
    const order = result.data[0];
    console.log('Order Placed:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(`  Order ID:  ${order.ordId}`);
    console.log(`  Status:    ${order.sCode === '0' ? 'Success' : order.sMsg}`);
    console.log('───────────────────────────────────────────────────────────\n');
  } else {
    console.log(`Error: ${result.msg}`);
  }

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
