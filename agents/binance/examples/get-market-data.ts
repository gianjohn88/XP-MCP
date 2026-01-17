/**
 * Example: Get market data from Binance
 */

const API_URL = process.env.BINANCE_TESTNET === 'true'
  ? 'https://testnet.binance.vision'
  : 'https://api.binance.com';

interface TickerPrice {
  symbol: string;
  price: string;
}

interface Ticker24h {
  symbol: string;
  priceChange: string;
  priceChangePercent: string;
  lastPrice: string;
  highPrice: string;
  lowPrice: string;
  volume: string;
  quoteVolume: string;
}

async function getTickerPrice(symbol: string): Promise<TickerPrice> {
  const response = await fetch(`${API_URL}/api/v3/ticker/price?symbol=${symbol}`);
  if (!response.ok) throw new Error(`Get price failed: ${response.status}`);
  return response.json();
}

async function getTicker24h(symbol: string): Promise<Ticker24h> {
  const response = await fetch(`${API_URL}/api/v3/ticker/24hr?symbol=${symbol}`);
  if (!response.ok) throw new Error(`Get 24h failed: ${response.status}`);
  return response.json();
}

async function main() {
  const symbol = process.argv[2] || 'BTCUSDT';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Binance Market Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Get current price
  const price = await getTickerPrice(symbol);
  console.log(`${symbol} Current Price: $${parseFloat(price.price).toLocaleString()}\n`);

  // Get 24h statistics
  const ticker = await getTicker24h(symbol);
  
  console.log('24-Hour Statistics:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Price Change:    ${ticker.priceChange} (${ticker.priceChangePercent}%)`);
  console.log(`  High:            $${parseFloat(ticker.highPrice).toLocaleString()}`);
  console.log(`  Low:             $${parseFloat(ticker.lowPrice).toLocaleString()}`);
  console.log(`  Volume:          ${parseFloat(ticker.volume).toLocaleString()} ${symbol.replace('USDT', '')}`);
  console.log(`  Quote Volume:    $${parseFloat(ticker.quoteVolume).toLocaleString()}`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
