/**
 * Base HTTP Client for Raydium APIs
 */

export interface ClientConfig {
  useDevnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected mainApiUrl: string;
  protected tradeApiUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.mainApiUrl = config.useDevnet 
      ? 'https://api-v3-devnet.raydium.io'
      : 'https://api-v3.raydium.io';
    this.tradeApiUrl = 'https://transaction-v1.raydium.io';
  }

  /**
   * Make HTTP request to Raydium API
   */
  protected async request<T>(options: {
    baseUrl?: string;
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: unknown;
  }): Promise<T> {
    const { baseUrl = this.mainApiUrl, method = 'GET', path, params, body } = options;

    const url = new URL(`${baseUrl}${path}`);
    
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

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Raydium API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
