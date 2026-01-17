// Example: List Google Drive files
const TOKEN = process.env.GOOGLE_ACCESS_TOKEN;

async function listFiles() {
  const response = await fetch('https://www.googleapis.com/drive/v3/files?pageSize=10', {
    headers: { 'Authorization': `Bearer ${TOKEN}` },
  });
  return response.json();
}

async function main() {
  const files = await listFiles();
  console.log(files);
}
main().catch(console.error);
