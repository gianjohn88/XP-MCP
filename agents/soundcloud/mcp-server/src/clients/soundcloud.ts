import { BaseClient } from "./base.js";

export class SoundCloudClient extends BaseClient {
  async getTrack(id: string): Promise<any> { return this.request(`/tracks/${id}`); }
  async searchTracks(query: string, limit = 20): Promise<any> { return this.request(`/tracks?q=${encodeURIComponent(query)}&limit=${limit}`); }
  async getUser(id: string): Promise<any> { return this.request(`/users/${id}`); }
  async getUserPlaylists(userId: string): Promise<any> { return this.request(`/users/${userId}/playlists`); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/tracks?limit=1'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
