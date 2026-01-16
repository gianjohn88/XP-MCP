/**
 * Example: Get Meteora DLMM pair analytics
 */

const API_URL = 'https://dlmm-api.meteora.ag';

interface PairInfo {
  name: string;
  currentPrice: number;
  liquidity: string;
  tradeVolume24h: number;
  fees24h: number;
  apr: number;
  binStep: number;
}

interface VolumeEntry {
  timestamp: number;
  volume: number;
}

async function getPair(pairAddress: string): Promise<PairInfo> {
  const response = await fetch(`${API_URL}/pair/${pairAddress}`);
  if (!response.ok) throw new Error(`Get pair failed: ${response.status}`);
  return response.json();
}

async function getVolumeHistory(pairAddress: string, days: number): Promise<VolumeEntry[]> {
  const response = await fetch(
    `${API_URL}/pair/${pairAddress}/analytic/pair_trade_volume?days=${days}`
  );
  if (!response.ok) throw new Error(`Get volume failed: ${response.status}`);
  return response.json();
}

function formatNumber(num: number): string {
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

async function main() {
  const pairAddress = process.argv[2];

  if (!pairAddress) {
    console.error('Usage: npx tsx get-pair-analytics.ts <pair_address>');
    console.error('Example: npx tsx get-pair-analytics.ts 5rCf1DM8LjKTw4YqhnoLcngyZYeNnQqztScTogYHAS6');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('☄️  Meteora DLMM Pair Analytics');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Get pair info
  const pair = await getPair(pairAddress);

  console.log('Pair Details:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Name:          ${pair.name}`);
  console.log(`  Current Price: ${pair.currentPrice}`);
  console.log(`  TVL:           ${formatNumber(parseFloat(pair.liquidity))}`);
  console.log(`  24h Volume:    ${formatNumber(pair.tradeVolume24h)}`);
  console.log(`  24h Fees:      ${formatNumber(pair.fees24h)}`);
  console.log(`  APR:           ${pair.apr.toFixed(2)}%`);
  console.log(`  Bin Step:      ${pair.binStep}`);

  // Get volume history
  console.log('\n7-Day Volume History:');
  console.log('───────────────────────────────────────────────────────────');

  const volumeHistory = await getVolumeHistory(pairAddress, 7);
  
  for (const entry of volumeHistory.slice(-7)) {
    const date = new Date(entry.timestamp * 1000).toLocaleDateString();
    const volume = formatNumber(entry.volume);
    console.log(`  ${date}: ${volume}`);
  }

  console.log('\n═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
