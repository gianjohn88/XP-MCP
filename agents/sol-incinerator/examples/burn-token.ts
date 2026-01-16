/**
 * Example: Burn a token with Sol Incinerator
 */

const API_URL = 'https://v1.api.sol-incinerator.com';
const API_KEY = process.env.INCINERATOR_API_KEY;

interface BurnPreviewResponse {
  assetId: string;
  assetType: string;
  estimatedReclaim: number;
  fee: number;
  netReclaim: number;
  accountsToClose: number;
}

async function burnPreview(
  userPublicKey: string,
  assetId: string
): Promise<BurnPreviewResponse> {
  const response = await fetch(`${API_URL}/burn/preview`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY && { 'x-api-key': API_KEY }),
    },
    body: JSON.stringify({ userPublicKey, assetId }),
  });
  if (!response.ok) throw new Error(`Preview failed: ${response.status}`);
  return response.json();
}

async function main() {
  const wallet = process.argv[2];
  const assetId = process.argv[3];

  if (!wallet || !assetId) {
    console.error('Usage: npx tsx burn-token.ts <wallet_address> <asset_id>');
    process.exit(1);
  }

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('🔥 Sol Incinerator - Burn Preview');
  console.log('═══════════════════════════════════════════════════════════\n');

  console.log('⚠️  WARNING: Burning is IRREVERSIBLE!\n');

  // Preview the burn
  console.log('Analyzing asset...\n');
  const preview = await burnPreview(wallet, assetId);

  console.log('Burn Preview:');
  console.log('───────────────────────────────────────────────────────────');
  console.log(`  Asset ID:           ${preview.assetId.slice(0, 20)}...`);
  console.log(`  Asset Type:         ${preview.assetType}`);
  console.log(`  Accounts to close:  ${preview.accountsToClose}`);
  console.log(`  Estimated reclaim:  ${(preview.estimatedReclaim / 1e9).toFixed(6)} SOL`);
  console.log(`  Service fee:        ${(preview.fee / 1e9).toFixed(6)} SOL`);
  console.log(`  Net reclaim:        ${(preview.netReclaim / 1e9).toFixed(6)} SOL`);
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('Before burning, verify:');
  console.log('  ✓ This is the correct asset');
  console.log('  ✓ The asset has no value');
  console.log('  ✓ You really want to burn it\n');

  console.log('To execute burn:');
  console.log('───────────────────────────────────────────────────────────');
  console.log('  1. Call incinerator_burn with:');
  console.log(`     - userPublicKey: ${wallet.slice(0, 8)}...`);
  console.log(`     - assetId: ${assetId.slice(0, 8)}...`);
  console.log('     - closeAccount: true');
  console.log('  2. Sign the returned transaction');
  console.log('  3. Submit to network');
  console.log('───────────────────────────────────────────────────────────\n');

  console.log('═══════════════════════════════════════════════════════════\n');
}

main().catch(console.error);
