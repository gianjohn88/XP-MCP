/**
 * Example: Get market data from Coinbase Exchange
 */

const API_URL = process.env.COINBASE_SANDBOX === 'true'
  ? 'https://api-public.sandbox.exchange.coinbase.com'
  : 'https://api.exchange.coinbase.com';

interface Ticker {
  trade_id: number;
  price: string;
  size: string;
  time: string;
  bid: string;
  ask: string;
  volume: string;
}

interface Stats {
  open: string;
  high: string;
  low: string;
  last: string;
  volume: string;
  volume_30day: string;
}

async function getTicker(productId: string): Promise<Ticker> {
  const response = await fetch(`${API_URL}/products/${productId}/ticker`);
  if (!response.ok) throw new Error(`Get ticker failed: ${response.status}`);
  return response.json();
}

async function getStats(productId: string): Promise<Stats> {
  const response = await fetch(`${API_URL}/products/${productId}/stats`);
  if (!response.ok) throw new Error(`Get stats failed: ${response.status}`);
  return response.json();
}

async function main() {
  const productId = process.argv[2] || 'BTC-USD';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Coinbase Exchange Market Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  const [ticker, stats] = await Promise.all([
    getTicker(productId),
    getStats(productId),
  ]);

  const changePercent = ((parseFloat(stats.last) - parseFloat(stats.open)) / parseFloat(stats.open)) * 100;
  const changeSign = changePercent >= 0 ? '+' : '';

  console.log(`${productId}`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Last Price:     $${parseFloat(ticker.price).toLocaleString()}`);
  console.log(`  Bid:            $${parseFloat(ticker.bid).toLocaleString()}`);
  console.log(`  Ask:            $${parseFloat(ticker.ask).toLocaleString()}`);
  console.log(`  24h Change:     ${changeSign}${changePercent.toFixed(2)}%`);
  console.log(`  24h High:       $${parseFloat(stats.high).toLocaleString()}`);
  console.log(`  24h Low:        $${parseFloat(stats.low).toLocaleString()}`);
  console.log(`  24h Volume:     ${parseFloat(stats.volume).toLocaleString()}`);
  console.log(`  30d Volume:     ${parseFloat(stats.volume_30day).toLocaleString()}`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Usage: npx tsx get-market-data.ts [product_id]');
  console.log('Example: npx tsx get-market-data.ts ETH-USD\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
