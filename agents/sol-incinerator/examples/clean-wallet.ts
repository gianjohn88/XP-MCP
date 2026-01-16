/**
 * Example: Clean up wallet with Sol Incinerator
 */

const API_URL = 'https://v1.api.sol-incinerator.com';
const API_KEY = process.env.INCINERATOR_API_KEY;

interface BatchPreviewResponse {
  totalAccounts: number;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  transactionCount: number;
  accounts: Array<{
    address: string;
    mint: string;
    estimatedReclaim: number;
  }>;
}

interface BatchCloseResponse {
  transactions: string[];
  totalAccounts: number;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  transactionCount: number;
}

async function batchCloseAllPreview(userPublicKey: string): Promise<BatchPreviewResponse> {
  const response = await fetch(`${API_URL}/batch/close-all/preview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY && { 'x-api-key': API_KEY }),
    },
    body: JSON.stringify({ userPublicKey }),
  });
  if (!response.ok) throw new Error(`Preview failed: ${response.status}`);
  return response.json();
}

async function batchCloseAll(userPublicKey: string): Promise<BatchCloseResponse> {
  const response = await fetch(`${API_URL}/batch/close-all`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY && { 'x-api-key': API_KEY }),
    },
    body: JSON.stringify({ userPublicKey }),
  });
  if (!response.ok) throw new Error(`Batch close failed: ${response.status}`);
  return response.json();
}

async function main() {
  const wallet = process.argv[2];

  if (!wallet) {
    console.error('Usage: npx tsx clean-wallet.ts <wallet_address>');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🔥 Sol Incinerator - Wallet Cleanup');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Step 1: Preview
  console.log('Step 1: Scanning for empty accounts...\n');
  const preview = await batchCloseAllPreview(wallet);

  if (preview.totalAccounts === 0) {
    console.log('✨ Wallet is clean! No empty accounts found.\n');
    console.log('═══════════════════════════════════════════════════════════\n');
    return;
  }

  console.log('Empty Accounts Found:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Total accounts:     ${preview.totalAccounts}`);
  console.log(`  Estimated reclaim:  ${(preview.estimatedReclaim / 1e9).toFixed(6)} SOL`);
  console.log(`  Service fee:        ${(preview.fee / 1e9).toFixed(6)} SOL`);
  console.log(`  Net reclaim:        ${(preview.netReclaim / 1e9).toFixed(6)} SOL`);
  console.log(`  Transactions:       ${preview.transactionCount}`);
  console.log('───────────────────────────────────────────────────────────\n');

  // Show first few accounts
  if (preview.accounts.length > 0) {
    console.log('Sample accounts:');
    for (const account of preview.accounts.slice(0, 5)) {
      const addr = account.address.slice(0, 8) + '...' + account.address.slice(-8);
      const mint = account.mint.slice(0, 8) + '...' + account.mint.slice(-8);
      console.log(`  ${addr} (mint: ${mint})`);
    }
    if (preview.accounts.length > 5) {
      console.log(`  ... and ${preview.accounts.length - 5} more\n`);
    } else {
      console.log('');
    }
  }

  // Step 2: Execute (in production, would sign and submit)
  console.log('Step 2: To execute cleanup:');
  console.log('───────────────────────────────────────────────────────────');
  console.log('  1. Call incinerator_batch_close_all');
  console.log('  2. Sign each returned transaction');
  console.log('  3. Submit to network');
  console.log('───────────────────────────────────────────────────────────\n');

  console.log(`💰 You can reclaim ${(preview.netReclaim / 1e9).toFixed(6)} SOL!\n`);

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
