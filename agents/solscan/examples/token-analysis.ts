/**
 * Example: Token Analysis
 * 
 * Analyzes a token's metadata, holders, and markets.
 */

const SOLSCAN_API_KEY = process.env.SOLSCAN_API_KEY;
const BASE_URL = 'https://pro-api.solscan.io/v2.0';

interface TokenMeta {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  price: number;
  price_change_24h: number;
  volume_24h: number;
  market_cap: number;
  holder: number;
  supply: string;
  tag: string[];
  extensions: {
    website?: string;
    twitter?: string;
    coingecko_id?: string;
  };
}

interface TokenHolder {
  address: string;
  amount: number;
  decimals: number;
  rank: number;
}

interface TokenMarket {
  pool_id: string;
  program_id: string;
  token1: string;
  token2: string;
  tvl: number;
  volume_24h: number;
  apy: number;
}

async function getTokenMeta(address: string): Promise<TokenMeta> {
  const url = new URL('/token/meta', BASE_URL);
  url.searchParams.set('address', address);

  const response = await fetch(url.toString(), {
    headers: { 'token': SOLSCAN_API_KEY! },
  });

  const result = await response.json();
  return result.data;
}

async function getTokenHolders(address: string, limit = 10): Promise<TokenHolder[]> {
  const url = new URL('/token/holders', BASE_URL);
  url.searchParams.set('address', address);
  url.searchParams.set('page_size', limit.toString());

  const response = await fetch(url.toString(), {
    headers: { 'token': SOLSCAN_API_KEY! },
  });

  const result = await response.json();
  return result.data || [];
}

async function getTokenMarkets(address: string): Promise<TokenMarket[]> {
  const url = new URL('/token/markets', BASE_URL);
  url.searchParams.set('address', address);

  const response = await fetch(url.toString(), {
    headers: { 'token': SOLSCAN_API_KEY! },
  });

  const result = await response.json();
  return result.data || [];
}

function formatNumber(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
  return num.toFixed(2);
}

function shortenAddress(addr: string): string {
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
}

// Known program names
const PROGRAM_NAMES: Record<string, string> = {
  '675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8': 'Raydium V4',
  'CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK': 'Raydium CLMM',
  'whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc': 'Orca Whirlpool',
  'LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo': 'Meteora',
};

async function main() {
  // Example: Analyze BONK token
  const tokenAddress = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';
  
  console.log('=== Token Analysis ===\n');
  
  // Get metadata
  const meta = await getTokenMeta(tokenAddress);
  
  console.log(`📊 ${meta.name} (${meta.symbol})`);
  console.log(`   Address: ${shortenAddress(meta.address)}`);
  console.log(`   Price: $${meta.price.toFixed(8)}`);
  console.log(`   24h Change: ${meta.price_change_24h >= 0 ? '+' : ''}${meta.price_change_24h.toFixed(2)}%`);
  console.log(`   Market Cap: $${formatNumber(meta.market_cap)}`);
  console.log(`   24h Volume: $${formatNumber(meta.volume_24h)}`);
  console.log(`   Holders: ${formatNumber(meta.holder)}`);
  console.log(`   Tags: ${meta.tag.join(', ') || 'None'}`);
  
  if (meta.extensions.website) {
    console.log(`   Website: ${meta.extensions.website}`);
  }
  if (meta.extensions.twitter) {
    console.log(`   Twitter: ${meta.extensions.twitter}`);
  }
  console.log();
  
  // Get top holders
  console.log('--- Top Holders ---');
  const holders = await getTokenHolders(tokenAddress, 5);
  const totalSupply = parseFloat(meta.supply);
  
  for (const holder of holders) {
    const balance = holder.amount / Math.pow(10, holder.decimals);
    const percentage = (balance / totalSupply) * 100;
    console.log(`   #${holder.rank} ${shortenAddress(holder.address)}: ${formatNumber(balance)} (${percentage.toFixed(2)}%)`);
  }
  console.log();
  
  // Get markets
  console.log('--- Trading Pools ---');
  const markets = await getTokenMarkets(tokenAddress);
  const sortedMarkets = markets.sort((a, b) => b.tvl - a.tvl).slice(0, 5);
  
  for (const market of sortedMarkets) {
    const programName = PROGRAM_NAMES[market.program_id] || shortenAddress(market.program_id);
    console.log(`   ${programName}`);
    console.log(`      TVL: $${formatNumber(market.tvl)}`);
    console.log(`      24h Volume: $${formatNumber(market.volume_24h)}`);
    if (market.apy > 0) {
      console.log(`      APY: ${market.apy.toFixed(2)}%`);
    }
  }
}

main();
