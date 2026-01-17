/**
 * Example: Get OnlyBAGs leaderboard
 */
async function main() {
  const response = await fetch('https://api.bags.fm/v1/leaderboard?period=7d&limit=10');
  const data = await response.json();
  console.log('Top Traders:', data);
}
main().catch(console.error);
