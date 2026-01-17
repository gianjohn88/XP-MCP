/**
 * Example: Get cryptocurrency prices from CoinMarketCap
 */

const API_URL = process.env.CMC_SANDBOX === 'true'
  ? 'https://sandbox-api.coinmarketcap.com'
  : 'https://pro-api.coinmarketcap.com';

const API_KEY = process.env.CMC_API_KEY;

interface CMCResponse {
  status: { error_code: number; error_message: string };
  data: Record<string, {
    id: number;
    name: string;
    symbol: string;
    quote: {
      USD: {
        price: number;
        percent_change_24h: number;
        market_cap: number;
        volume_24h: number;
      };
    };
  }>;
}

async function getQuotes(symbols: string): Promise<CMCResponse> {
  if (!API_KEY) throw new Error('CMC_API_KEY required');

  const response = await fetch(
    `${API_URL}/v2/cryptocurrency/quotes/latest?symbol=${symbols}&convert=USD`,
    {
      headers: {
        'X-CMC_PRO_API_KEY': API_KEY,
        'Accept': 'application/json',
      },
    }
  );

  return response.json();
}

async function main() {
  if (!API_KEY) {
    console.log('\n═══════════════════════════════════════════════════════════');
    console.log('📊 CoinMarketCap Price Example');
    console.log('═══════════════════════════════════════════════════════════\n');
    
    console.log('⚠️  CMC_API_KEY not set.\n');
    
    console.log('To get prices:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Get API key from https://coinmarketcap.com/api/');
    console.log('2. Set environment variable:');
    console.log('   export CMC_API_KEY=your_key');
    console.log('3. Run this script again');
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  const symbols = process.argv[2] || 'BTC,ETH,SOL';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 CoinMarketCap Prices');
  console.log('═══════════════════════════════════════════════════════════\n');

  const data = await getQuotes(symbols);

  if (data.status.error_code !== 0) {
    console.error(`Error: ${data.status.error_message}`);
    return;
  }

  console.log('Cryptocurrency Prices:');
  console.log('───────────────────────────────────────────────────────────');

  for (const [symbol, coin] of Object.entries(data.data)) {
    const quote = coin.quote.USD;
    const changeSign = quote.percent_change_24h >= 0 ? '+' : '';
    
    console.log(`  ${coin.name} (${symbol})`);
    console.log(`    Price:      $${quote.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}`);
    console.log(`    24h Change: ${changeSign}${quote.percent_change_24h.toFixed(2)}%`);
    console.log(`    Market Cap: $${(quote.market_cap / 1e9).toFixed(2)}B`);
    console.log(`    Volume 24h: $${(quote.volume_24h / 1e9).toFixed(2)}B`);
    console.log('');
  }

  console.log('───────────────────────────────────────────────────────────');
  console.log('Usage: npx tsx get-prices.ts [symbols]');
  console.log('Example: npx tsx get-prices.ts BTC,ETH,SOL,DOGE\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
