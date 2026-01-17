/**
 * Example: Get market data from OKX
 */

const API_URL = 'https://www.okx.com';

interface TickerResponse {
  code: string;
  data: Array<{
    instId: string;
    last: string;
    open24h: string;
    high24h: string;
    low24h: string;
    vol24h: string;
    volCcy24h: string;
    askPx: string;
    bidPx: string;
    ts: string;
  }>;
}

async function getTicker(instId: string): Promise<TickerResponse> {
  const response = await fetch(`${API_URL}/api/v5/market/ticker?instId=${instId}`);
  if (!response.ok) throw new Error(`Get ticker failed: ${response.status}`);
  return response.json();
}

async function main() {
  const instId = process.argv[2] || 'BTC-USDT';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 OKX Market Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  const data = await getTicker(instId);
  
  if (data.code !== '0' || data.data.length === 0) {
    console.error('Failed to get ticker data');
    return;
  }

  const ticker = data.data[0];
  const changePercent = ((parseFloat(ticker.last) - parseFloat(ticker.open24h)) / parseFloat(ticker.open24h)) * 100;
  const changeSign = changePercent >= 0 ? '+' : '';

  console.log(`${instId}`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Last Price:     $${parseFloat(ticker.last).toLocaleString()}`);
  console.log(`  Bid:            $${parseFloat(ticker.bidPx).toLocaleString()}`);
  console.log(`  Ask:            $${parseFloat(ticker.askPx).toLocaleString()}`);
  console.log(`  24h Change:     ${changeSign}${changePercent.toFixed(2)}%`);
  console.log(`  24h High:       $${parseFloat(ticker.high24h).toLocaleString()}`);
  console.log(`  24h Low:        $${parseFloat(ticker.low24h).toLocaleString()}`);
  console.log(`  24h Volume:     ${parseFloat(ticker.vol24h).toLocaleString()}`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Usage: npx tsx get-market-data.ts [instId]');
  console.log('Examples:');
  console.log('  npx tsx get-market-data.ts ETH-USDT');
  console.log('  npx tsx get-market-data.ts BTC-USDT-SWAP\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
