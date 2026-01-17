/**
 * Base HTTP Client for BitPay API
 */

export interface ClientConfig {
  apiToken: string;
  testnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig) {
    this.config = config;
    this.baseUrl = config.testnet
      ? 'https://test.bitpay.com'
      : 'https://bitpay.com';
  }

  protected async request<T>(options: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    params?: Record<string, unknown>;
    body?: Record<string, unknown>;
  }): Promise<T> {
    const { method, path, params = {}, body } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    // Add query params for GET requests
    if (method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
      // Add token to query params
      url.searchParams.append('token', this.config.apiToken);
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-accept-version': '2.0.0',
    };

    const requestBody = method !== 'GET' && body ? {
      ...body,
      token: this.config.apiToken,
    } : undefined;

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: requestBody ? JSON.stringify(requestBody) : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(`BitPay API Error ${response.status}: ${error.error || JSON.stringify(error)}`);
    }

    const data = await response.json();
    return data.data || data;
  }
}
