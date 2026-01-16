/**
 * Base HTTP Client for Sol Incinerator API
 */

export interface ClientConfig {
  apiKey?: string;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl = 'https://v1.api.sol-incinerator.com';

  constructor(config: ClientConfig = {}) {
    this.config = config;
  }

  protected async request<T>(options: {
    method?: string;
    path: string;
    body?: unknown;
    requiresAuth?: boolean;
  }): Promise<T> {
    const { method = 'GET', path, body, requiresAuth = true } = options;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (requiresAuth && this.config.apiKey) {
      headers['x-api-key'] = this.config.apiKey;
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Sol Incinerator API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
