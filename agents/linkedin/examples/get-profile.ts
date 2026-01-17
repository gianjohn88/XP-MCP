// Example: Get LinkedIn profile
const TOKEN = process.env.LINKEDIN_ACCESS_TOKEN;

async function getProfile() {
  const response = await fetch('https://api.linkedin.com/v2/me', {
    headers: { 'Authorization': `Bearer ${TOKEN}` },
  });
  return response.json();
}

async function main() {
  const profile = await getProfile();
  console.log(profile);
}
main().catch(console.error);
