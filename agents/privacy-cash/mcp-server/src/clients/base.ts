/**
 * Base Client for Privacy Cash SDK
 */

export interface ClientConfig {
  privateKey?: string;
  rpcUrl?: string;
  network?: 'mainnet-beta' | 'devnet';
}

export class BaseClient {
  protected config: ClientConfig;
  protected rpcUrl: string;

  constructor(config: ClientConfig) {
    this.config = config;
    this.rpcUrl = config.rpcUrl || 
      (config.network === 'devnet' 
        ? 'https://api.devnet.solana.com' 
        : 'https://api.mainnet-beta.solana.com');
  }

  /**
   * Make RPC request to Solana
   */
  protected async rpcRequest<T>(
    method: string,
    params: unknown[]
  ): Promise<T> {
    const response = await fetch(this.rpcUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: `privacy-cash-${Date.now()}`,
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
}
