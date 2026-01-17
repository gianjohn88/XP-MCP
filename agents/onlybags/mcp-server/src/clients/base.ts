export interface ClientConfig {
  apiKey?: string;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl = 'https://api.bags.fm';

  constructor(config: ClientConfig = {}) {
    this.config = config;
  }

  protected async request<T>(options: {
    method: 'GET' | 'POST';
    path: string;
    params?: Record<string, unknown>;
  }): Promise<T> {
    const { method, path, params = {} } = options;
    const url = new URL(`${this.baseUrl}${path}`);
    
    if (method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) url.searchParams.append(key, String(value));
      });
    }

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (this.config.apiKey) headers['X-API-Key'] = this.config.apiKey;

    const response = await fetch(url.toString(), { method, headers });
    if (!response.ok) throw new Error(`API Error ${response.status}`);
    return response.json();
  }
}
