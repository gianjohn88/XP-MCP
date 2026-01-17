/**
 * Example: Get Kalshi markets
 * 
 * Note: Public endpoints don't require authentication
 */

const API_URL = process.env.KALSHI_DEMO === 'true'
  ? 'https://demo-api.kalshi.co/trade-api/v2'
  : 'https://trading-api.kalshi.com/trade-api/v2';

interface Market {
  ticker: string;
  title: string;
  status: string;
  yes_bid: number;
  yes_ask: number;
  volume: number;
}

async function getMarkets(params?: {
  status?: string;
  limit?: number;
}): Promise<{ markets: Market[] }> {
  const url = new URL(`${API_URL}/markets`);
  
  if (params?.status) url.searchParams.append('status', params.status);
  if (params?.limit) url.searchParams.append('limit', String(params.limit));

  const response = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json' },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`API error: ${JSON.stringify(error)}`);
  }

  return response.json();
}

async function main() {
  const status = process.argv[2] || 'open';
  const limit = parseInt(process.argv[3] || '10');

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Kalshi Markets');
  console.log('═══════════════════════════════════════════════════════════\n');

  const data = await getMarkets({ status, limit });

  console.log(`Found ${data.markets.length} ${status} markets:`);
  console.log('───────────────────────────────────────────────────────────');

  for (const market of data.markets.slice(0, 10)) {
    console.log(`\n  ${market.ticker}`);
    console.log(`    ${market.title}`);
    console.log(`    Yes: ${market.yes_bid}¢ / ${market.yes_ask}¢`);
    console.log(`    Volume: ${market.volume}`);
  }

  console.log('\n───────────────────────────────────────────────────────────');
  console.log('Usage: npx tsx get-markets.ts [status] [limit]');
  console.log('Example: npx tsx get-markets.ts open 20\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
