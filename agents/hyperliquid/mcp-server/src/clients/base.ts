/**
 * Base HTTP Client for Hyperliquid API
 */

export interface ClientConfig {
  walletAddress?: string;
  privateKey?: string;
  testnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.testnet
      ? 'https://api.hyperliquid-testnet.xyz'
      : 'https://api.hyperliquid.xyz';
  }

  protected async request<T>(options: {
    endpoint: 'info' | 'exchange';
    body: Record<string, unknown>;
  }): Promise<T> {
    const { endpoint, body } = options;

    const response = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Hyperliquid API Error ${response.status}: ${error}`);
    }

    return response.json();
  }
}
