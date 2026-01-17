export class BaseClient {
  protected accessToken: string;
  protected baseUrl = 'https://oauth.reddit.com';

  constructor(accessToken: string) { this.accessToken = accessToken; }

  protected async request<T>(options: { method: 'GET' | 'POST'; path: string; params?: Record<string, unknown>; body?: unknown }): Promise<T> {
    const { method, path, params = {}, body } = options;
    const url = new URL(`${this.baseUrl}${path}`);
    if (method === 'GET') Object.entries(params).forEach(([k, v]) => v !== undefined && url.searchParams.append(k, String(v)));
    const response = await fetch(url.toString(), {
      method,
      headers: { 'Authorization': `Bearer ${this.accessToken}`, 'Content-Type': 'application/json', 'User-Agent': 'MCP-Reddit/1.0' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new Error(`Reddit API Error ${response.status}`);
    return response.json();
  }
}
