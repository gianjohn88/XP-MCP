/**
 * Base HTTP Client for Vanish API
 */

export interface ClientConfig {
  apiKey: string;
  useDevnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig) {
    this.config = config;
    this.baseUrl = config.useDevnet
      ? 'https://core-api-dev.vanish.trade'
      : 'https://core-api.vanish.trade';
  }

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
          url.searchParams.append(key, String(value));
        }
      });
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-api-key': this.config.apiKey,
    };

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Vanish API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
