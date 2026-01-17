import { BaseClient } from "./base.js";

export class PinataClient extends BaseClient {
  async pinJson(content: Record<string, unknown>, name?: string): Promise<any> {
    return this.request('/pinning/pinJSONToIPFS', {
      method: 'POST',
      body: JSON.stringify({ pinataContent: content, pinataMetadata: { name } }),
    });
  }
  async unpin(cid: string): Promise<any> {
    return this.request(`/pinning/unpin/${cid}`, { method: 'DELETE' });
  }
  async listPins(status = 'pinned', pageLimit = 10): Promise<any> {
    return this.request(`/data/pinList?status=${status}&pageLimit=${pageLimit}`);
  }
  async getPin(cid: string): Promise<any> {
    return this.request(`/data/pinList?hashContains=${cid}`);
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/data/testAuthentication'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
