/**
 * Example: Get swap quote from Jupiter
 */

const API_URL = process.env.JUPITER_API_KEY 
  ? 'https://api.jup.ag' 
  : 'https://lite-api.jup.ag';

// Common token addresses
const SOL = 'So11111111111111111111111111111111111111112';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';
const BONK = 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263';

interface QuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  priceImpactPct: string;
  routePlan: Array<{
    swapInfo: {
      label: string;
      inAmount: string;
      outAmount: string;
    };
    percent: number;
  }>;
}

async function getQuote(
  inputMint: string,
  outputMint: string,
  amount: string,
  slippageBps = 50
): Promise<QuoteResponse> {
  const url = new URL(`${API_URL}/swap/v1/quote`);
  url.searchParams.append('inputMint', inputMint);
  url.searchParams.append('outputMint', outputMint);
  url.searchParams.append('amount', amount);
  url.searchParams.append('slippageBps', slippageBps.toString());

  const headers: Record<string, string> = {};
  if (process.env.JUPITER_API_KEY) {
    headers['x-api-key'] = process.env.JUPITER_API_KEY;
  }

  const response = await fetch(url.toString(), { headers });
  
  if (!response.ok) {
    throw new Error(`Quote failed: ${response.status}`);
  }

  return response.json();
}

function formatAmount(amount: string, decimals: number): string {
  const value = parseInt(amount) / Math.pow(10, decimals);
  return value.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

async function main() {
  const inputMint = process.argv[2] || SOL;
  const outputMint = process.argv[3] || USDC;
  const amountArg = process.argv[4] || '1';
  
  // Convert to smallest unit (assuming SOL with 9 decimals)
  const inputDecimals = inputMint === SOL ? 9 : 6;
  const outputDecimals = outputMint === SOL ? 9 : outputMint === BONK ? 5 : 6;
  const amount = (parseFloat(amountArg) * Math.pow(10, inputDecimals)).toString();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🪐 Jupiter Swap Quote');
  console.log('═══════════════════════════════════════════════════════════\n');

  console.log(`Input:  ${amountArg} (${inputMint.slice(0, 8)}...)`);
  console.log(`Output: ${outputMint.slice(0, 8)}...`);
  console.log(`API:    ${API_URL}\n`);

  const quote = await getQuote(inputMint, outputMint, amount);

  console.log('───────────────────────────────────────────────────────────');
  console.log('📊 Quote Result');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`Input Amount:  ${formatAmount(quote.inAmount, inputDecimals)}`);
  console.log(`Output Amount: ${formatAmount(quote.outAmount, outputDecimals)}`);
  console.log(`Price Impact:  ${quote.priceImpactPct}%`);
  
  console.log('\n📍 Route:');
  for (const step of quote.routePlan) {
    console.log(`   ${step.swapInfo.label} (${step.percent}%)`);
  }

  console.log('\n═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
