/**
 * Example: Deposit and withdraw with Vanish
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

interface DepositAddressResponse {
  address: string;
  tokenAddress: string;
  expiresAt: number;
}

interface BalanceResponse {
  balances: Array<{
    tokenAddress: string;
    amount: string;
    usdValue: number;
  }>;
  totalUsdValue: number;
}

async function getDepositAddress(tokenAddress: string): Promise<DepositAddressResponse> {
  const url = new URL(`${API_URL}/deposit_address`);
  url.searchParams.append('token_address', tokenAddress);

  const response = await fetch(url.toString(), {
    headers: { 'x-api-key': API_KEY! }
  });
  if (!response.ok) throw new Error(`Get deposit address failed: ${response.status}`);
  return response.json();
}

async function getBalances(): Promise<BalanceResponse> {
  const response = await fetch(`${API_URL}/account/balances`, {
    headers: { 'x-api-key': API_KEY! }
  });
  if (!response.ok) throw new Error(`Get balances failed: ${response.status}`);
  return response.json();
}

async function main() {
  const action = process.argv[2] || 'deposit';

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('👻 Vanish Deposit & Withdraw');
  console.log('═══════════════════════════════════════════════════════════\n');

  if (action === 'deposit') {
    // Get deposit address
    console.log('Getting deposit address for SOL...\n');
    const deposit = await getDepositAddress(SOL);

    console.log('Deposit Details:');
    console.log('───────────────────────────────────────────────────────────');
    console.log(`  Address: ${deposit.address}`);
    console.log(`  Token:   SOL`);
    console.log(`  Expires: ${new Date(deposit.expiresAt * 1000).toLocaleString()}`);
    console.log('───────────────────────────────────────────────────────────\n');

    console.log('Next steps:');
    console.log('1. Send SOL to the deposit address');
    console.log('2. Wait for on-chain confirmation');
    console.log('3. Call vanish_commit_deposit to finalize\n');

  } else if (action === 'balances') {
    // Get shielded balances
    console.log('Getting shielded balances...\n');
    const balances = await getBalances();

    console.log('Shielded Balances:');
    console.log('───────────────────────────────────────────────────────────');
    
    if (balances.balances.length === 0) {
      console.log('  No shielded balances');
    } else {
      for (const balance of balances.balances) {
        const token = balance.tokenAddress.slice(0, 8) + '...';
        console.log(`  ${token}: ${balance.amount} ($${balance.usdValue.toFixed(2)})`);
      }
      console.log('───────────────────────────────────────────────────────────');
      console.log(`  Total: $${balances.totalUsdValue.toFixed(2)}`);
    }
    console.log('');

  } else if (action === 'withdraw') {
    console.log('Withdrawal Flow:');
    console.log('───────────────────────────────────────────────────────────');
    console.log('1. Call vanish_create_withdrawal with:');
    console.log('   - tokenAddress: token to withdraw');
    console.log('   - amount: amount to withdraw');
    console.log('   - destinationAddress: your wallet');
    console.log('   - signature: signed request');
    console.log('2. Sign and submit the returned transaction');
    console.log('3. Call vanish_commit_withdrawal to finalize');
    console.log('───────────────────────────────────────────────────────────\n');
  }

  console.log('Usage: npx tsx deposit-withdraw.ts [deposit|balances|withdraw]\n');
  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
