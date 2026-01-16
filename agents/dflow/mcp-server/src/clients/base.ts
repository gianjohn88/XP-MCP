/**
 * Base HTTP Client for DFlow APIs
 */

export interface ClientConfig {
  apiKey: string;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl = 'https://quote-api.dflow.net';

  constructor(config: ClientConfig) {
    this.config = config;
  }

  /**
   * Make HTTP request to DFlow API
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
      'x-api-key': this.config.apiKey,
    };

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`DFlow API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
