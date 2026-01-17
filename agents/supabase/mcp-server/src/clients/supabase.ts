import { BaseClient } from "./base.js";

export class SupabaseClient extends BaseClient {
  async query(table: string, select = '*', filters?: Record<string, string>): Promise<any> {
    let url = `/rest/v1/${table}?select=${select}`;
    if (filters) Object.entries(filters).forEach(([k, v]) => url += `&${k}=${v}`);
    return this.request(url);
  }
  async insert(table: string, data: Record<string, unknown>): Promise<any> {
    return this.request(`/rest/v1/${table}`, { method: 'POST', body: JSON.stringify(data), headers: { 'Prefer': 'return=representation' } });
  }
  async update(table: string, data: Record<string, unknown>, filters: Record<string, string>): Promise<any> {
    let url = `/rest/v1/${table}?`;
    Object.entries(filters).forEach(([k, v]) => url += `${k}=${v}&`);
    return this.request(url, { method: 'PATCH', body: JSON.stringify(data), headers: { 'Prefer': 'return=representation' } });
  }
  async delete(table: string, filters: Record<string, string>): Promise<any> {
    let url = `/rest/v1/${table}?`;
    Object.entries(filters).forEach(([k, v]) => url += `${k}=${v}&`);
    return this.request(url, { method: 'DELETE' });
  }
  async rpc(functionName: string, params: Record<string, unknown>): Promise<any> {
    return this.request(`/rest/v1/rpc/${functionName}`, { method: 'POST', body: JSON.stringify(params) });
  }
  async storageList(bucket: string, path = ''): Promise<any> {
    return this.request(`/storage/v1/object/list/${bucket}`, { method: 'POST', body: JSON.stringify({ prefix: path }) });
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/rest/v1/'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
