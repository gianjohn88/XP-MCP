/**
 * Base HTTP Client for Meteora DLMM API
 */

export class BaseClient {
  protected baseUrl = 'https://dlmm-api.meteora.ag';

  protected async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
  }): Promise<T> {
    const { method = 'GET', path, params } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    if (params && method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      method,
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Meteora API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
