/**
 * Example: Get Meteora DLMM pools
 */

const API_URL = 'https://dlmm-api.meteora.ag';

interface PairInfo {
  address: string;
  name: string;
  liquidity: string;
  tradeVolume24h: number;
  apr: number;
  binStep: number;
  currentPrice: number;
}

async function getAllPairs(): Promise<PairInfo[]> {
  const response = await fetch(`${API_URL}/pair/all`);
  if (!response.ok) throw new Error(`Get pairs failed: ${response.status}`);
  return response.json();
}

function formatNumber(num: number): string {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

async function main() {
  const sortBy = process.argv[2] || 'liquidity';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('☄️  Meteora DLMM Pools');
  console.log('═══════════════════════════════════════════════════════════\n');

  const pairs = await getAllPairs();

  // Sort pairs
  let sortedPairs: PairInfo[];
  switch (sortBy) {
    case 'volume':
      sortedPairs = pairs.sort((a, b) => b.tradeVolume24h - a.tradeVolume24h);
      break;
    case 'apr':
      sortedPairs = pairs.sort((a, b) => b.apr - a.apr);
      break;
    default:
      sortedPairs = pairs.sort((a, b) => parseFloat(b.liquidity) - parseFloat(a.liquidity));
  }

  const topPairs = sortedPairs.slice(0, 15);

  console.log(`Sorted by: ${sortBy}`);
  console.log(`Total pairs: ${pairs.length}\n`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(' Pair              | TVL          | 24h Vol      | APR      | Bin');
  console.log('───────────────────────────────────────────────────────────');

  for (const pair of topPairs) {
    const name = pair.name.padEnd(17);
    const tvl = formatNumber(parseFloat(pair.liquidity)).padEnd(12);
    const volume = formatNumber(pair.tradeVolume24h).padEnd(12);
    const apr = `${pair.apr.toFixed(2)}%`.padEnd(8);
    const binStep = pair.binStep.toString();
    
    console.log(` ${name} | ${tvl} | ${volume} | ${apr} | ${binStep}`);
  }

  console.log('───────────────────────────────────────────────────────────\n');
  console.log('Sort options: liquidity (default), volume, apr\n');
}

main().catch(console.error);
