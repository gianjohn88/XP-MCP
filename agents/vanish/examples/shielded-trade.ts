/**
 * Example: Shielded trade with Vanish
 */

const API_URL = process.env.VANISH_USE_DEVNET === 'true'
  ? 'https://core-api-dev.vanish.trade'
  : 'https://core-api.vanish.trade';

const API_KEY = process.env.VANISH_API_KEY;

if (!API_KEY) {
  console.error('Error: VANISH_API_KEY environment variable required');
  process.exit(1);
}

const SOL = 'So11111111111111111111111111111111111111112';
const USDC = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v';

interface OneTimeWalletResponse {
  publicKey: string;
  expiresAt: number;
}

interface TradeResponse {
  tradeId: string;
  status: string;
  expectedOutput: string;
}

async function getOneTimeWallet(): Promise<OneTimeWalletResponse> {
  const response = await fetch(`${API_URL}/one-time-wallet`, {
    headers: { 'x-api-key': API_KEY! }
  });
  if (!response.ok) throw new Error(`Get OTW failed: ${response.status}`);
  return response.json();
}

async function createTrade(params: {
  user: string;
  sourceToken: string;
  targetToken: string;
  amount: string;
  swapTransaction: string;
  oneTimeWallet: string;
  timestamp: number;
  signature: string;
}): Promise<TradeResponse> {
  const response = await fetch(`${API_URL}/trade/create`, {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY!,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(params)
  });
  if (!response.ok) throw new Error(`Create trade failed: ${response.status}`);
  return response.json();
}

async function main() {
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('👻 Vanish Shielded Trade');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Step 1: Get one-time wallet
  console.log('Step 1: Getting one-time wallet...');
  const otw = await getOneTimeWallet();
  console.log(`   Public Key: ${otw.publicKey.slice(0, 8)}...${otw.publicKey.slice(-8)}`);
  console.log(`   Expires: ${new Date(otw.expiresAt * 1000).toLocaleString()}\n`);

  // Step 2: Build swap transaction
  console.log('Step 2: Building swap transaction...');
  console.log('   In production, use Jupiter or other aggregator');
  console.log('   to build swap tx with one-time wallet\n');

  // Placeholder - in production, build real swap tx
  const mockSwapTx = 'base64_encoded_swap_transaction';

  // Step 3: Create shielded trade
  console.log('Step 3: Creating shielded trade...');
  console.log('   Note: This example shows the flow but requires');
  console.log('   real signatures and swap transaction\n');

  // In production:
  // const trade = await createTrade({
  //   user: 'user_id',
  //   sourceToken: SOL,
  //   targetToken: USDC,
  //   amount: '1000000000',  // 1 SOL
  //   swapTransaction: realSwapTx,
  //   oneTimeWallet: otw.publicKey,
  //   timestamp: Date.now(),
  //   signature: await signMessage(...)
  // });

  console.log('Trade Flow Summary:');
  console.log('───────────────────────────────────────────────────────────');
  console.log('1. ✅ Get one-time wallet');
  console.log('2. ⏳ Build swap transaction with OTW');
  console.log('3. ⏳ Create trade with signed request');
  console.log('4. ⏳ Execute (Jito bundle or standard tx)');
  console.log('5. ⏳ Commit trade to finalize');
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Benefits of shielded trading:');
  console.log('• Your wallet identity is hidden');
  console.log('• Trade executes through one-time wallet');
  console.log('• ~200ms overhead for stealth injection');
  console.log('• MEV protection with Jito bundles\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
