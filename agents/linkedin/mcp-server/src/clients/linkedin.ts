import { BaseClient } from "./base.js";

export class LinkedInClient extends BaseClient {
  async getProfile(): Promise<any> { return this.request('/me'); }
  async getConnections(): Promise<any> { return this.request('/connections?q=viewer'); }
  async getOrganization(id: string): Promise<any> { return this.request(`/organizations/${id}`); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/me'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
