import { BaseClient } from "./base.js";

export class SalesforceClient extends BaseClient {
  async query(soql: string): Promise<any> {
    return this.request(`/query?q=${encodeURIComponent(soql)}`);
  }
  async search(sosl: string): Promise<any> {
    return this.request(`/search?q=${encodeURIComponent(sosl)}`);
  }
  async getRecord(sobject: string, id: string): Promise<any> {
    return this.request(`/sobjects/${sobject}/${id}`);
  }
  async createRecord(sobject: string, data: Record<string, unknown>): Promise<any> {
    return this.request(`/sobjects/${sobject}`, { method: 'POST', body: JSON.stringify(data) });
  }
  async updateRecord(sobject: string, id: string, data: Record<string, unknown>): Promise<void> {
    await fetch(`${this.instanceUrl}/services/data/${this.apiVersion}/sobjects/${sobject}/${id}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${this.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  }
  async deleteRecord(sobject: string, id: string): Promise<void> {
    await fetch(`${this.instanceUrl}/services/data/${this.apiVersion}/sobjects/${sobject}/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
  }
  async describe(sobject: string): Promise<any> {
    return this.request(`/sobjects/${sobject}/describe`);
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/limits'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
