/**
 * Example: Get cryptocurrency prices from CoinGecko
 * 
 * Note: CoinGecko works without API key (public API)
 */

const API_URL = 'https://api.coingecko.com/api/v3';

interface PriceResponse {
  [coinId: string]: {
    usd: number;
    usd_24h_change?: number;
    usd_market_cap?: number;
  };
}

async function getPrice(ids: string): Promise<PriceResponse> {
  const response = await fetch(
    `${API_URL}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

async function main() {
  const ids = process.argv[2] || 'bitcoin,ethereum,solana';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 CoinGecko Prices');
  console.log('═══════════════════════════════════════════════════════════\n');

  const data = await getPrice(ids);

  console.log('Cryptocurrency Prices:');
  console.log('───────────────────────────────────────────────────────────');

  for (const [id, info] of Object.entries(data)) {
    const changeSign = (info.usd_24h_change || 0) >= 0 ? '+' : '';
    
    console.log(`  ${id}`);
    console.log(`    Price:      $${info.usd.toLocaleString(undefined, { maximumFractionDigits: 2 })}`);
    if (info.usd_24h_change !== undefined) {
      console.log(`    24h Change: ${changeSign}${info.usd_24h_change.toFixed(2)}%`);
    }
    if (info.usd_market_cap !== undefined) {
      console.log(`    Market Cap: $${(info.usd_market_cap / 1e9).toFixed(2)}B`);
    }
    console.log('');
  }

  console.log('───────────────────────────────────────────────────────────');
  console.log('Usage: npx tsx get-prices.ts [coin_ids]');
  console.log('Example: npx tsx get-prices.ts bitcoin,ethereum,dogecoin\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
