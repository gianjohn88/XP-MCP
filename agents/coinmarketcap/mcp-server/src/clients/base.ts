/**
 * Base HTTP Client for CoinMarketCap API
 */

export interface ClientConfig {
  apiKey?: string;
  sandbox?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.sandbox
      ? 'https://sandbox-api.coinmarketcap.com'
      : 'https://pro-api.coinmarketcap.com';
  }

  protected async request<T>(options: {
    path: string;
    params?: Record<string, unknown>;
  }): Promise<T> {
    const { path, params = {} } = options;

    if (!this.config.apiKey) {
      throw new Error('CoinMarketCap API key required');
    }

    const url = new URL(`${this.baseUrl}${path}`);
    
    // Add query params
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-CMC_PRO_API_KEY': this.config.apiKey,
        'Accept': 'application/json',
      },
    });

    const data = await response.json();

    if (data.status?.error_code !== 0) {
      throw new Error(`CMC API Error ${data.status?.error_code}: ${data.status?.error_message}`);
    }

    return data.data;
  }

  protected async requestWithStatus<T>(options: {
    path: string;
    params?: Record<string, unknown>;
  }): Promise<{ data: T; status: { credit_count: number; elapsed: number } }> {
    const { path, params = {} } = options;

    if (!this.config.apiKey) {
      throw new Error('CoinMarketCap API key required');
    }

    const url = new URL(`${this.baseUrl}${path}`);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-CMC_PRO_API_KEY': this.config.apiKey,
        'Accept': 'application/json',
      },
    });

    const data = await response.json();

    if (data.status?.error_code !== 0) {
      throw new Error(`CMC API Error ${data.status?.error_code}: ${data.status?.error_message}`);
    }

    return { data: data.data, status: data.status };
  }
}
