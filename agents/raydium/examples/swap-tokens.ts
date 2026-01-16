/**
 * Example: Swap tokens on Raydium
 */

const MAIN_API = 'https://api-v3.raydium.io';
const TRADE_API = 'https://transaction-v1.raydium.io';

const SOL = 'So11111111111111111111111111111111111111112';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

interface SwapQuoteResponse {
  id: string;
  success: boolean;
  data: {
    inputMint: string;
    inputAmount: string;
    outputMint: string;
    outputAmount: string;
    priceImpactPct: number;
    routePlan: Array<{
      poolId: string;
      inputMint: string;
      outputMint: string;
    }>;
  };
}

interface SwapTransactionResponse {
  id: string;
  success: boolean;
  data: Array<{
    transaction: string;
    lastValidBlockHeight: number;
  }>;
}

async function getSwapQuote(
  inputMint: string,
  outputMint: string,
  amount: string,
  slippageBps: number
): Promise<SwapQuoteResponse> {
  const url = new URL(`${TRADE_API}/compute/swap-base-in`);
  url.searchParams.append('inputMint', inputMint);
  url.searchParams.append('outputMint', outputMint);
  url.searchParams.append('amount', amount);
  url.searchParams.append('slippageBps', slippageBps.toString());
  url.searchParams.append('txVersion', 'V0');

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`Quote failed: ${response.status}`);
  }
  return response.json();
}

async function getPriorityFee(): Promise<{ data: { default: { h: string } } }> {
  const response = await fetch(`${TRADE_API}/priority-fee`);
  if (!response.ok) {
    throw new Error(`Priority fee failed: ${response.status}`);
  }
  return response.json();
}

async function getSwapTransaction(
  swapResponse: SwapQuoteResponse,
  wallet: string,
  priorityFee: string
): Promise<SwapTransactionResponse> {
  const response = await fetch(`${TRADE_API}/transaction/swap-base-in`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      computeUnitPriceMicroLamports: priorityFee,
      swapResponse,
      txVersion: 'V0',
      wallet,
      wrapSol: true,
      unwrapSol: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`Transaction failed: ${response.status}`);
  }
  return response.json();
}

async function main() {
  const wallet = process.argv[2];
  const amountSol = parseFloat(process.argv[3] || '0.1');

  if (!wallet) {
    console.error('Usage: npx tsx swap-tokens.ts <wallet_address> [amount_sol]');
    process.exit(1);
  }

  const amount = (amountSol * 1e9).toString();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌟 Raydium Token Swap');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Step 1: Get quote
  console.log('Step 1: Getting quote...');
  const quote = await getSwapQuote(SOL, USDC, amount, 100);

  if (!quote.success) {
    console.error('Quote failed');
    process.exit(1);
  }

  const expectedUsdc = parseInt(quote.data.outputAmount) / 1e6;
  console.log(`   ${amountSol} SOL → ${expectedUsdc.toFixed(2)} USDC`);
  console.log(`   Price Impact: ${quote.data.priceImpactPct}%`);
  console.log(`   Route: ${quote.data.routePlan.length} hop(s)\n`);

  // Check price impact
  if (quote.data.priceImpactPct > 1) {
    console.warn('⚠️  Warning: High price impact!\n');
  }

  // Step 2: Get priority fee
  console.log('Step 2: Getting priority fee...');
  const fee = await getPriorityFee();
  console.log(`   Priority fee: ${fee.data.default.h} microlamports\n`);

  // Step 3: Build transaction
  console.log('Step 3: Building transaction...');
  const tx = await getSwapTransaction(quote, wallet, fee.data.default.h);

  if (!tx.success) {
    console.error('Transaction build failed');
    process.exit(1);
  }

  console.log(`   Transaction built successfully`);
  console.log(`   Valid until block: ${tx.data[0].lastValidBlockHeight}\n`);

  // Step 4: Sign and send (requires wallet)
  console.log('Step 4: Sign and send transaction');
  console.log(`   Transaction (base64): ${tx.data[0].transaction.slice(0, 50)}...`);
  console.log('\n   To execute, decode and sign with your wallet.\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
