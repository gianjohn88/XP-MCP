/**
 * Base HTTP Client for Helius APIs
 */

export interface ClientConfig {
  apiKey: string;
  rpcUrl?: string;
  apiUrl?: string;
  timeout?: number;
}

export class BaseClient {
  protected config: ClientConfig;
  protected rpcUrl: string;
  protected apiUrl: string;

  constructor(config: ClientConfig) {
    this.config = config;
    this.rpcUrl = config.rpcUrl || `https://mainnet.helius-rpc.com/?api-key=${config.apiKey}`;
    this.apiUrl = config.apiUrl || 'https://api.helius.xyz/v0';
  }

  /**
   * Make JSON-RPC request to Helius RPC
   */
  protected async rpcRequest<T>(
    method: string,
    params: Record<string, unknown>
  ): Promise<T> {
    const response = await fetch(this.rpcUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: `helius-${Date.now()}`,
        method,
        params,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`RPC Error ${response.status}: ${error}`);
    }

    const data = await response.json();
    
    if (data.error) {
      throw new Error(`RPC Error: ${data.error.message || JSON.stringify(data.error)}`);
    }

    return data.result;
  }

  /**
   * Make REST API request to Helius API
   */
  protected async apiRequest<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: unknown;
  }): Promise<T> {
    const { method = 'GET', path, params, body } = options;

    const url = new URL(`${this.apiUrl}${path}`);
    url.searchParams.append('api-key', this.config.apiKey);
    
    if (params && method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
