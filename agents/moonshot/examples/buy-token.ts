/**
 * Example: Buy tokens on Moonshot bonding curve
 */

// Note: This example shows the API flow. In production, use @moonit/sdk

const API_URL = process.env.MOONSHOT_ENVIRONMENT === 'devnet'
  ? 'https://api-devnet.moon.it'
  : 'https://api.moon.it';

interface TokenInfo {
  mint: string;
  name: string;
  symbol: string;
  curvePosition: {
    currentPrice: number;
    marketCap: number;
    progress: number;
  };
  graduated: boolean;
}

interface QuoteResponse {
  inputAmount: string;
  outputAmount: string;
  priceImpact: number;
  fee: string;
}

async function getToken(mint: string): Promise<TokenInfo> {
  const response = await fetch(`${API_URL}/token/${mint}`);
  if (!response.ok) throw new Error(`Get token failed: ${response.status}`);
  return response.json();
}

async function getQuote(
  tokenMint: string,
  amount: string,
  side: 'buy' | 'sell',
  fixedSide: 'in' | 'out'
): Promise<QuoteResponse> {
  const url = new URL(`${API_URL}/quote`);
  url.searchParams.append('tokenMint', tokenMint);
  url.searchParams.append('amount', amount);
  url.searchParams.append('side', side);
  url.searchParams.append('fixedSide', fixedSide);

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error(`Get quote failed: ${response.status}`);
  return response.json();
}

async function main() {
  const tokenMint = process.argv[2];
  const amountSol = parseFloat(process.argv[3] || '0.1');

  if (!tokenMint) {
    console.error('Usage: npx tsx buy-token.ts <token_mint> [amount_sol]');
    process.exit(1);
  }

  const amount = (amountSol * 1e9).toString();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🚀 Moonshot Token Buy');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Step 1: Get token info
  console.log('Step 1: Getting token info...');
  const token = await getToken(tokenMint);

  console.log(`   Name: ${token.name} (${token.symbol})`);
  console.log(`   Price: ${token.curvePosition.currentPrice} SOL`);
  console.log(`   Market Cap: ${token.curvePosition.marketCap} SOL`);
  console.log(`   Progress: ${token.curvePosition.progress}%`);
  console.log(`   Graduated: ${token.graduated}\n`);

  if (token.graduated) {
    console.log('⚠️  Token has graduated. Use DEX instead.\n');
    process.exit(0);
  }

  // Step 2: Get quote
  console.log('Step 2: Getting quote...');
  const quote = await getQuote(tokenMint, amount, 'buy', 'in');

  const outputTokens = parseInt(quote.outputAmount) / 1e9;
  console.log(`   Input: ${amountSol} SOL`);
  console.log(`   Output: ${outputTokens.toLocaleString()} ${token.symbol}`);
  console.log(`   Price Impact: ${quote.priceImpact}%`);
  console.log(`   Fee: ${parseInt(quote.fee) / 1e9} SOL\n`);

  if (quote.priceImpact > 5) {
    console.warn('⚠️  Warning: High price impact!\n');
  }

  console.log('Step 3: To execute, sign and submit the transaction');
  console.log('   Use @moonit/sdk for full transaction flow\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
