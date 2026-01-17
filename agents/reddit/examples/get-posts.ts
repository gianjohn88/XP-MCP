// Example: Get Reddit posts
async function main() {
  const response = await fetch('https://www.reddit.com/r/programming/hot.json?limit=10');
  const data = await response.json();
  console.log(data.data.children.map((p: any) => p.data.title));
}
main().catch(console.error);
