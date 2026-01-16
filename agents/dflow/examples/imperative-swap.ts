/**
 * Example: Imperative swap with DFlow
 * Full control over route and execution
 */

const API_URL = 'https://quote-api.dflow.net';
const API_KEY = process.env.DFLOW_API_KEY;

if (!API_KEY) {
  console.error('Error: DFLOW_API_KEY environment variable required');
  process.exit(1);
}

const SOL = 'So11111111111111111111111111111111111111112';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

interface QuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  priceImpactPct: string;
  routePlan: Array<{
    swapInfo: { label: string };
    percent: number;
  }>;
}

interface SwapResponse {
  swapTransaction: string;
  lastValidBlockHeight: number;
  prioritizationFeeLamports: number;
  simulationError?: string;
}

async function getQuote(
  inputMint: string,
  outputMint: string,
  amount: string,
  slippageBps = 50
): Promise<QuoteResponse> {
  const url = new URL(`${API_URL}/quote`);
  url.searchParams.append('inputMint', inputMint);
  url.searchParams.append('outputMint', outputMint);
  url.searchParams.append('amount', amount);
  url.searchParams.append('slippageBps', slippageBps.toString());

  const response = await fetch(url.toString(), {
    headers: { 'x-api-key': API_KEY! }
  });
  
  if (!response.ok) {
    throw new Error(`Quote failed: ${response.status}`);
  }

  return response.json();
}

async function getSwapTransaction(
  quoteResponse: QuoteResponse,
  userPublicKey: string
): Promise<SwapResponse> {
  const response = await fetch(`${API_URL}/swap`, {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY!,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      quoteResponse,
      userPublicKey,
      wrapAndUnwrapSol: true,
      computeUnitPriceMicroLamports: 'auto',
      dynamicComputeUnitLimit: true
    })
  });

  if (!response.ok) {
    throw new Error(`Swap failed: ${response.status}`);
  }

  return response.json();
}

async function main() {
  const userPublicKey = process.argv[2];
  const amountSol = parseFloat(process.argv[3] || '0.1');

  if (!userPublicKey) {
    console.error('Usage: npx tsx imperative-swap.ts <wallet_address> [amount_sol]');
    process.exit(1);
  }

  const amount = (amountSol * 1e9).toString();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌊 DFlow Imperative Swap');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Step 1: Get quote
  console.log('Step 1: Getting quote...');
  const quote = await getQuote(SOL, USDC, amount, 50);
  
  const expectedUsdc = parseInt(quote.outAmount) / 1e6;
  console.log(`   ${amountSol} SOL → ${expectedUsdc.toFixed(2)} USDC`);
  console.log(`   Price Impact: ${quote.priceImpactPct}%`);
  console.log(`   Route: ${quote.routePlan.map(r => r.swapInfo.label).join(' → ')}\n`);

  // Check price impact
  if (parseFloat(quote.priceImpactPct) > 1) {
    console.warn('⚠️  Warning: High price impact!\n');
  }

  // Step 2: Get swap transaction
  console.log('Step 2: Building transaction...');
  const swap = await getSwapTransaction(quote, userPublicKey);

  if (swap.simulationError) {
    console.error(`❌ Simulation failed: ${swap.simulationError}`);
    process.exit(1);
  }

  console.log(`   Transaction built successfully`);
  console.log(`   Priority fee: ${swap.prioritizationFeeLamports / 1e9} SOL`);
  console.log(`   Valid until block: ${swap.lastValidBlockHeight}\n`);

  // Step 3: Sign and send (requires wallet)
  console.log('Step 3: Sign and send transaction');
  console.log(`   Transaction (base64): ${swap.swapTransaction.slice(0, 50)}...`);
  console.log('\n   To execute, decode and sign with your wallet.\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
