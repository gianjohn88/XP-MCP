/**
 * Example: Get Raydium pools
 */

const API_URL = 'https://api-v3.raydium.io';

interface PoolInfo {
  id: string;
  type: string;
  mintA: { symbol: string };
  mintB: { symbol: string };
  tvl: number;
  day: {
    volume: number;
    apr: number;
  };
}

interface PoolListResponse {
  success: boolean;
  data: {
    count: number;
    data: PoolInfo[];
  };
}

async function getPools(params: {
  poolType?: string;
  poolSortField?: string;
  sortType?: string;
  pageSize?: number;
}): Promise<PoolListResponse> {
  const url = new URL(`${API_URL}/pools/info/list`);
  url.searchParams.append('poolType', params.poolType || 'all');
  url.searchParams.append('poolSortField', params.poolSortField || 'volume24h');
  url.searchParams.append('sortType', params.sortType || 'desc');
  url.searchParams.append('pageSize', (params.pageSize || 20).toString());
  url.searchParams.append('page', '1');

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Get pools failed: ${response.status}`);
  }
  return response.json();
}

function formatNumber(num: number): string {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

async function main() {
  const poolType = process.argv[2] || 'all';
  const sortBy = process.argv[3] || 'volume24h';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌟 Raydium Pools');
  console.log('═══════════════════════════════════════════════════════════\n');

  console.log(`Pool Type: ${poolType}`);
  console.log(`Sort By: ${sortBy}\n`);

  const pools = await getPools({
    poolType,
    poolSortField: sortBy,
    pageSize: 15,
  });

  if (!pools.success) {
    console.error('Failed to get pools');
    process.exit(1);
  }

  console.log(`Found ${pools.data.count} pools\n`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(' Pair              | Type         | TVL          | 24h Vol      | APR');
  console.log('───────────────────────────────────────────────────────────');

  for (const pool of pools.data.data) {
    const pair = `${pool.mintA.symbol}/${pool.mintB.symbol}`.padEnd(17);
    const type = pool.type.padEnd(12);
    const tvl = formatNumber(pool.tvl).padEnd(12);
    const volume = formatNumber(pool.day.volume).padEnd(12);
    const apr = `${pool.day.apr.toFixed(2)}%`;
    
    console.log(` ${pair} | ${type} | ${tvl} | ${volume} | ${apr}`);
  }

  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Pool Types: all, standard, concentrated, cpmm');
  console.log('Sort Fields: default, liquidity, volume24h, fee24h, apr24h\n');
}

main().catch(console.error);
