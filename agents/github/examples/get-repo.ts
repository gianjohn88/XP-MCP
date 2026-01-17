// Example: Get GitHub repository
const TOKEN = process.env.GITHUB_TOKEN;

async function getRepo(owner: string, repo: string) {
  const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Accept': 'application/vnd.github+json',
    },
  });
  return response.json();
}

async function main() {
  const repo = await getRepo('facebook', 'react');
  console.log(repo);
}
main().catch(console.error);
