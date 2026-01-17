// Example: Pin JSON to IPFS
const JWT = process.env.PINATA_JWT;

async function pinJson(content: object, name: string) {
  const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${JWT}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ pinataContent: content, pinataMetadata: { name } }),
  });
  return response.json();
}

async function main() {
  const result = await pinJson({ message: 'Hello IPFS!' }, 'my-first-pin');
  console.log('Pinned:', result);
  console.log('IPFS URL:', `https://gateway.pinata.cloud/ipfs/${result.IpfsHash}`);
}
main().catch(console.error);
