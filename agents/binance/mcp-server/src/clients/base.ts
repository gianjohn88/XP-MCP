/**
 * Base HTTP Client for Binance API
 */

import crypto from 'crypto';

export interface ClientConfig {
  apiKey?: string;
  secretKey?: string;
  testnet?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.testnet
      ? 'https://testnet.binance.vision'
      : 'https://api.binance.com';
  }

  protected sign(queryString: string): string {
    if (!this.config.secretKey) {
      throw new Error('Secret key required for signing');
    }
    return crypto
      .createHmac('sha256', this.config.secretKey)
      .update(queryString)
      .digest('hex');
  }

  protected async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    signed?: boolean;
  }): Promise<T> {
    const { method = 'GET', path, params = {}, signed = false } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    const headers: Record<string, string> = {
      'Content-Type': 'application/x-www-form-urlencoded',
    };

    if (this.config.apiKey) {
      headers['X-MBX-APIKEY'] = this.config.apiKey;
    }

    let queryString = '';
    const filteredParams: Record<string, string> = {};
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        filteredParams[key] = String(value);
      }
    });

    if (signed) {
      filteredParams.timestamp = Date.now().toString();
      filteredParams.recvWindow = '5000';
      queryString = new URLSearchParams(filteredParams).toString();
      filteredParams.signature = this.sign(queryString);
      queryString = new URLSearchParams(filteredParams).toString();
    } else {
      queryString = new URLSearchParams(filteredParams).toString();
    }

    if (method === 'GET' || method === 'DELETE') {
      url.search = queryString;
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: method === 'POST' ? queryString : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ msg: response.statusText }));
      throw new Error(`Binance API Error ${response.status}: ${error.msg || JSON.stringify(error)}`);
    }

    return response.json();
  }
}
