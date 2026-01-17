/**
 * Example: Get Lighter markets
 */

const API_URL = 'https://api.lighter.xyz';

async function getMarkets() {
  const response = await fetch(`${API_URL}/v1/markets`);
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
}

async function main() {
  console.log('\n📊 Lighter Markets\n');
  const markets = await getMarkets();
  for (const market of markets) {
    console.log(`  ${market.symbol}: ${market.status}`);
  }
}

main().catch(console.error);
