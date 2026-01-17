export class BaseClient {
  protected bearerToken: string;
  protected baseUrl = 'https://api.twitter.com/2';

  constructor(bearerToken: string) {
    this.bearerToken = bearerToken;
  }

  protected async request<T>(options: { method: 'GET' | 'POST' | 'DELETE'; path: string; params?: Record<string, unknown>; body?: unknown }): Promise<T> {
    const { method, path, params = {}, body } = options;
    const url = new URL(`${this.baseUrl}${path}`);
    if (method === 'GET') Object.entries(params).forEach(([k, v]) => v !== undefined && url.searchParams.append(k, String(v)));
    
    const response = await fetch(url.toString(), {
      method,
      headers: { 'Authorization': `Bearer ${this.bearerToken}`, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error(`Twitter API Error ${response.status}`);
    return response.json();
  }
}
