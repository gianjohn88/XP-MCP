/**
 * Example: Get market data from Bybit
 */

const API_URL = process.env.BYBIT_TESTNET === 'true'
  ? 'https://api-testnet.bybit.com'
  : 'https://api.bybit.com';

interface TickerResponse {
  retCode: number;
  result: {
    list: Array<{
      symbol: string;
      lastPrice: string;
      price24hPcnt: string;
      highPrice24h: string;
      lowPrice24h: string;
      volume24h: string;
      fundingRate: string;
      nextFundingTime: string;
    }>;
  };
}

async function getTicker(category: string, symbol: string): Promise<TickerResponse> {
  const url = `${API_URL}/v5/market/tickers?category=${category}&symbol=${symbol}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Get ticker failed: ${response.status}`);
  return response.json();
}

async function main() {
  const symbol = process.argv[2] || 'BTCUSDT';
  const category = process.argv[3] || 'linear';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Bybit Market Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  const data = await getTicker(category, symbol);
  
  if (data.retCode !== 0 || data.result.list.length === 0) {
    console.error('Failed to get ticker data');
    return;
  }

  const ticker = data.result.list[0];
  const changePercent = parseFloat(ticker.price24hPcnt) * 100;
  const changeSign = changePercent >= 0 ? '+' : '';

  console.log(`${symbol} (${category})`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Last Price:     $${parseFloat(ticker.lastPrice).toLocaleString()}`);
  console.log(`  24h Change:     ${changeSign}${changePercent.toFixed(2)}%`);
  console.log(`  24h High:       $${parseFloat(ticker.highPrice24h).toLocaleString()}`);
  console.log(`  24h Low:        $${parseFloat(ticker.lowPrice24h).toLocaleString()}`);
  console.log(`  24h Volume:     ${parseFloat(ticker.volume24h).toLocaleString()}`);
  
  if (ticker.fundingRate) {
    const fundingRate = parseFloat(ticker.fundingRate) * 100;
    const nextFunding = new Date(parseInt(ticker.nextFundingTime));
    console.log(`  Funding Rate:   ${fundingRate.toFixed(4)}%`);
    console.log(`  Next Funding:   ${nextFunding.toLocaleTimeString()}`);
  }
  
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Usage: npx tsx get-market-data.ts [symbol] [category]');
  console.log('Categories: spot, linear, inverse, option\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
