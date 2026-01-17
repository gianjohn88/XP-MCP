/**
 * Base HTTP Client for Lighter API
 */

export interface ClientConfig {
  address?: string;
  privateKey?: string;
  testnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.testnet
      ? 'https://testnet-api.lighter.xyz'
      : 'https://api.lighter.xyz';
  }

  protected async request<T>(options: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    params?: Record<string, unknown>;
    body?: Record<string, unknown>;
    authenticated?: boolean;
  }): Promise<T> {
    const { method, path, params = {}, body, authenticated = false } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    if (method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (authenticated && this.config.address) {
      const timestamp = Date.now();
      headers['X-Lighter-Address'] = this.config.address;
      headers['X-Lighter-Timestamp'] = timestamp.toString();
      // Note: In production, you'd sign with the private key
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(`Lighter API Error ${response.status}: ${JSON.stringify(error)}`);
    }

    return response.json();
  }
}
