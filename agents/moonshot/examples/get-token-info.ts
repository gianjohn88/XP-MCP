/**
 * Example: Get token info from Moonshot
 */

const API_URL = process.env.MOONSHOT_ENVIRONMENT === 'devnet'
  ? 'https://api-devnet.moon.it'
  : 'https://api.moon.it';

interface TokenInfo {
  mint: string;
  name: string;
  symbol: string;
  decimals: number;
  description?: string;
  curveType: string;
  curvePosition: {
    currentPrice: number;
    marketCap: number;
    totalSupply: string;
    circulatingSupply: string;
    collateral: string;
    progress: number;
    graduationThreshold: string;
  };
  graduated: boolean;
  creator: string;
}

async function getToken(mint: string): Promise<TokenInfo> {
  const response = await fetch(`${API_URL}/token/${mint}`);
  if (!response.ok) throw new Error(`Get token failed: ${response.status}`);
  return response.json();
}

async function main() {
  const tokenMint = process.argv[2];

  if (!tokenMint) {
    console.error('Usage: npx tsx get-token-info.ts <token_mint>');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🚀 Moonshot Token Info');
  console.log('═══════════════════════════════════════════════════════════\n');

  const token = await getToken(tokenMint);

  console.log('Token Details:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Name:        ${token.name}`);
  console.log(`  Symbol:      ${token.symbol}`);
  console.log(`  Mint:        ${token.mint}`);
  console.log(`  Decimals:    ${token.decimals}`);
  console.log(`  Curve Type:  ${token.curveType}`);
  console.log(`  Creator:     ${token.creator.slice(0, 8)}...${token.creator.slice(-8)}`);
  
  if (token.description) {
    console.log(`  Description: ${token.description.slice(0, 50)}...`);
  }

  console.log('\nCurve Position:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Current Price:    ${token.curvePosition.currentPrice} SOL`);
  console.log(`  Market Cap:       ${token.curvePosition.marketCap} SOL`);
  console.log(`  Collateral:       ${token.curvePosition.collateral} SOL`);
  console.log(`  Progress:         ${token.curvePosition.progress}%`);
  console.log(`  Graduation At:    ${token.curvePosition.graduationThreshold} SOL`);

  console.log('\nStatus:');
  console.log('───────────────────────────────────────────────────────────');
  if (token.graduated) {
    console.log('  ✅ Token has GRADUATED - Trade on DEX');
  } else {
    console.log('  🔄 Token is ACTIVE on bonding curve');
    const remaining = parseFloat(token.curvePosition.graduationThreshold) - 
                      parseFloat(token.curvePosition.collateral);
    console.log(`  📊 ${remaining.toFixed(2)} SOL until graduation`);
  }

  console.log('\n═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
