// Example: Query Salesforce accounts
const INSTANCE_URL = process.env.SF_INSTANCE_URL;
const TOKEN = process.env.SF_ACCESS_TOKEN;

async function queryAccounts() {
  const soql = 'SELECT Id, Name, Industry FROM Account LIMIT 10';
  const response = await fetch(`${INSTANCE_URL}/services/data/v59.0/query?q=${encodeURIComponent(soql)}`, {
    headers: { 'Authorization': `Bearer ${TOKEN}` },
  });
  return response.json();
}

async function main() {
  const accounts = await queryAccounts();
  console.log(accounts);
}
main().catch(console.error);
