/**
 * Example: Declarative swap with DFlow
 * Intent-based execution for better prices on large orders
 */

const API_URL = 'https://quote-api.dflow.net';
const API_KEY = process.env.DFLOW_API_KEY;

if (!API_KEY) {
  console.error('Error: DFLOW_API_KEY environment variable required');
  process.exit(1);
}

const SOL = 'So11111111111111111111111111111111111111112';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

interface IntentResponse {
  intentId: string;
  status: string;
  inputMint: string;
  outputMint: string;
  inputAmount: string;
  outputAmount?: string;
  transactionSignature?: string;
  createdAt: number;
  updatedAt: number;
}

async function submitIntent(
  inputMint: string,
  outputMint: string,
  amount: string,
  minOutputAmount: string,
  userPublicKey: string
): Promise<IntentResponse> {
  const response = await fetch(`${API_URL}/submit-intent`, {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY!,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      inputMint,
      outputMint,
      amount,
      minOutputAmount,
      userPublicKey,
      expiresAt: Math.floor(Date.now() / 1000) + 300 // 5 minutes
    })
  });

  if (!response.ok) {
    throw new Error(`Submit intent failed: ${response.status}`);
  }

  return response.json();
}

async function getIntentStatus(intentId: string): Promise<IntentResponse> {
  const url = new URL(`${API_URL}/intent-status`);
  url.searchParams.append('intentId', intentId);

  const response = await fetch(url.toString(), {
    headers: { 'x-api-key': API_KEY! }
  });

  if (!response.ok) {
    throw new Error(`Get intent status failed: ${response.status}`);
  }

  return response.json();
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  const userPublicKey = process.argv[2];
  const amountSol = parseFloat(process.argv[3] || '10');
  const minSlippagePct = parseFloat(process.argv[4] || '2');

  if (!userPublicKey) {
    console.error('Usage: npx tsx declarative-swap.ts <wallet_address> [amount_sol] [min_slippage_pct]');
    console.error('Example: npx tsx declarative-swap.ts ABC123... 10 2');
    process.exit(1);
  }

  const amount = (amountSol * 1e9).toString();
  
  // Calculate minimum output (assuming ~150 USDC per SOL with slippage)
  const estimatedUsdc = amountSol * 150;
  const minUsdc = estimatedUsdc * (1 - minSlippagePct / 100);
  const minOutputAmount = Math.floor(minUsdc * 1e6).toString();

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🌊 DFlow Declarative Swap (Intent-Based)');
  console.log('═══════════════════════════════════════════════════════════\n');

  console.log(`Input:  ${amountSol} SOL`);
  console.log(`Min Output: ${minUsdc.toFixed(2)} USDC (${minSlippagePct}% slippage)`);
  console.log(`Wallet: ${userPublicKey.slice(0, 8)}...${userPublicKey.slice(-8)}\n`);

  // Step 1: Submit intent
  console.log('Step 1: Submitting intent...');
  const intent = await submitIntent(
    SOL,
    USDC,
    amount,
    minOutputAmount,
    userPublicKey
  );

  console.log(`   Intent ID: ${intent.intentId}`);
  console.log(`   Status: ${intent.status}\n`);

  // Step 2: Poll for status
  console.log('Step 2: Waiting for execution...');
  
  let status = intent;
  let attempts = 0;
  const maxAttempts = 60; // 2 minutes max

  while (
    status.status !== 'filled' && 
    status.status !== 'failed' && 
    status.status !== 'expired' &&
    attempts < maxAttempts
  ) {
    await sleep(2000);
    status = await getIntentStatus(intent.intentId);
    process.stdout.write(`   Status: ${status.status}...\r`);
    attempts++;
  }

  console.log('\n');

  // Step 3: Show result
  console.log('───────────────────────────────────────────────────────────');
  
  if (status.status === 'filled') {
    const outputUsdc = parseInt(status.outputAmount || '0') / 1e6;
    console.log('✅ Intent Filled!');
    console.log(`   Input:  ${amountSol} SOL`);
    console.log(`   Output: ${outputUsdc.toFixed(2)} USDC`);
    console.log(`   Tx: ${status.transactionSignature}`);
  } else if (status.status === 'failed') {
    console.log('❌ Intent Failed');
    console.log('   Market conditions could not satisfy minimum output');
  } else if (status.status === 'expired') {
    console.log('⏰ Intent Expired');
    console.log('   Try again with different parameters');
  } else {
    console.log(`⏳ Still pending: ${status.status}`);
    console.log(`   Intent ID: ${intent.intentId}`);
    console.log('   Check status later with dflow_get_intent_status');
  }

  console.log('───────────────────────────────────────────────────────────\n');
}

main().catch(console.error);
