/**
 * Example: Search tweets
 */
const BEARER_TOKEN = process.env.TWITTER_BEARER_TOKEN;

async function searchTweets(query: string) {
  const response = await fetch(
    `https://api.twitter.com/2/tweets/search/recent?query=${encodeURIComponent(query)}&max_results=10`,
    { headers: { 'Authorization': `Bearer ${BEARER_TOKEN}` } }
  );
  return response.json();
}

async function main() {
  const results = await searchTweets('AI agents');
  console.log(results);
}

main().catch(console.error);
