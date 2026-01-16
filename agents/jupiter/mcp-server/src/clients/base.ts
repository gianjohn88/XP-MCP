/**
 * Base HTTP Client for Jupiter APIs
 */

export interface ClientConfig {
  apiKey?: string;
  usePaidApi?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    // Use paid API if API key provided, otherwise free tier
    this.baseUrl = config.usePaidApi || config.apiKey 
      ? 'https://api.jup.ag' 
      : 'https://lite-api.jup.ag';
  }

  /**
   * Make HTTP request to Jupiter API
   */
  protected async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: unknown;
  }): Promise<T> {
    const { method = 'GET', path, params, body } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    if (params && method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            url.searchParams.append(key, value.join(','));
          } else {
            url.searchParams.append(key, String(value));
          }
        }
      });
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.config.apiKey) {
      headers['x-api-key'] = this.config.apiKey;
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Jupiter API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
