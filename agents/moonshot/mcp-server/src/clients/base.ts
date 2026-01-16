/**
 * Base Client for Moonshot/Moonit
 */

export interface ClientConfig {
  rpcUrl: string;
  environment: 'mainnet' | 'devnet';
}

export class BaseClient {
  protected config: ClientConfig;

  constructor(config: ClientConfig) {
    this.config = config;
  }
}
