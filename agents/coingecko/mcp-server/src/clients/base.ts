/**
 * Base HTTP Client for CoinGecko API
 */

export interface ClientConfig {
  apiKey?: string;
  pro?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.pro
      ? 'https://pro-api.coingecko.com/api/v3'
      : 'https://api.coingecko.com/api/v3';
  }

  protected async request<T>(options: {
    path: string;
    params?: Record<string, unknown>;
  }): Promise<T> {
    const { path, params = {} } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    // Add query params
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });

    const headers: Record<string, string> = {
      'Accept': 'application/json',
    };

    // Add API key if provided
    if (this.config.apiKey) {
      if (this.config.pro) {
        headers['x-cg-pro-api-key'] = this.config.apiKey;
      } else {
        headers['x-cg-demo-api-key'] = this.config.apiKey;
      }
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(`CoinGecko API Error ${response.status}: ${error.error || JSON.stringify(error)}`);
    }

    return response.json();
  }
}
