/**
 * Example: Get market data from Hyperliquid
 */

const API_URL = process.env.HYPERLIQUID_TESTNET === 'true'
  ? 'https://api.hyperliquid-testnet.xyz'
  : 'https://api.hyperliquid.xyz';

interface Meta {
  universe: Array<{
    name: string;
    szDecimals: number;
    maxLeverage: number;
  }>;
}

async function getMeta(): Promise<Meta> {
  const response = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'meta' }),
  });
  if (!response.ok) throw new Error(`Get meta failed: ${response.status}`);
  return response.json();
}

async function getAllMids(): Promise<Record<string, string>> {
  const response = await fetch(`${API_URL}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'allMids' }),
  });
  if (!response.ok) throw new Error(`Get mids failed: ${response.status}`);
  return response.json();
}

async function main() {
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('📊 Hyperliquid Market Data');
  console.log('═══════════════════════════════════════════════════════════\n');

  const [meta, mids] = await Promise.all([getMeta(), getAllMids()]);

  console.log('Available Assets:');
  console.log('───────────────────────────────────────────────────────────');
  
  for (const asset of meta.universe.slice(0, 10)) {
    const price = mids[asset.name];
    if (price) {
      console.log(`  ${asset.name.padEnd(6)} $${parseFloat(price).toLocaleString().padStart(12)}  (${asset.maxLeverage}x max)`);
    }
  }
  
  if (meta.universe.length > 10) {
    console.log(`  ... and ${meta.universe.length - 10} more assets`);
  }
  
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Usage: npx tsx get-market-data.ts\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
