// Example: Search SoundCloud tracks
const CLIENT_ID = process.env.SOUNDCLOUD_CLIENT_ID;

async function searchTracks(query: string) {
  const response = await fetch(`https://api.soundcloud.com/tracks?q=${encodeURIComponent(query)}&client_id=${CLIENT_ID}`);
  return response.json();
}

async function main() {
  const tracks = await searchTracks('electronic');
  console.log(tracks);
}
main().catch(console.error);
