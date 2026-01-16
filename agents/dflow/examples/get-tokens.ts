/**
 * Example: Get supported tokens from DFlow
 */

const API_URL = 'https://quote-api.dflow.net';
const API_KEY = process.env.DFLOW_API_KEY;

if (!API_KEY) {
  console.error('Error: DFLOW_API_KEY environment variable required');
  process.exit(1);
}

interface TokenInfo {
  mint: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
}

async function getTokens(): Promise<TokenInfo[]> {
  const response = await fetch(`${API_URL}/tokens`, {
    headers: { 'x-api-key': API_KEY! }
  });

  if (!response.ok) {
    throw new Error(`Get tokens failed: ${response.status}`);
  }

  return response.json();
}

async function main() {
  const searchQuery = process.argv[2]?.toLowerCase();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌊 DFlow Supported Tokens');
  console.log('═══════════════════════════════════════════════════════════\n');

  const tokens = await getTokens();

  let filteredTokens = tokens;
  if (searchQuery) {
    filteredTokens = tokens.filter(t => 
      t.symbol.toLowerCase().includes(searchQuery) ||
      t.name.toLowerCase().includes(searchQuery) ||
      t.mint.toLowerCase() === searchQuery
    );
    console.log(`Searching for: "${searchQuery}"\n`);
  }

  console.log(`Found ${filteredTokens.length} tokens\n`);
  console.log('───────────────────────────────────────────────────────────');
  console.log(' Symbol   | Decimals | Mint');
  console.log('───────────────────────────────────────────────────────────');

  // Show first 20 tokens
  const displayTokens = filteredTokens.slice(0, 20);
  
  for (const token of displayTokens) {
    const symbol = token.symbol.padEnd(8);
    const decimals = token.decimals.toString().padEnd(8);
    const mint = `${token.mint.slice(0, 8)}...${token.mint.slice(-8)}`;
    console.log(` ${symbol} | ${decimals} | ${mint}`);
  }

  if (filteredTokens.length > 20) {
    console.log(`\n... and ${filteredTokens.length - 20} more tokens`);
  }

  console.log('───────────────────────────────────────────────────────────\n');

  if (!searchQuery) {
    console.log('Tip: Search for a token with: npx tsx get-tokens.ts <query>\n');
  }
}

main().catch(console.error);
