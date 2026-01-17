/**
 * Base HTTP Client for Bybit API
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
      ? 'https://api-testnet.bybit.com'
      : 'https://api.bybit.com';
  }

  protected sign(timestamp: string, recvWindow: string, params: string): string {
    if (!this.config.secretKey || !this.config.apiKey) {
      throw new Error('API key and secret required for signing');
    }
    const preSign = timestamp + this.config.apiKey + recvWindow + params;
    return crypto
      .createHmac('sha256', this.config.secretKey)
      .update(preSign)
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
      'Content-Type': 'application/json',
    };

    let body: string | undefined;

    // Filter out undefined/null params
    const filteredParams: Record<string, unknown> = {};
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        filteredParams[key] = value;
      }
    });

    if (signed && this.config.apiKey && this.config.secretKey) {
      const timestamp = Date.now().toString();
      const recvWindow = '5000';

      headers['X-BAPI-API-KEY'] = this.config.apiKey;
      headers['X-BAPI-TIMESTAMP'] = timestamp;
      headers['X-BAPI-RECV-WINDOW'] = recvWindow;

      if (method === 'GET') {
        const queryString = new URLSearchParams(
          filteredParams as Record<string, string>
        ).toString();
        url.search = queryString;
        headers['X-BAPI-SIGN'] = this.sign(timestamp, recvWindow, queryString);
      } else {
        body = JSON.stringify(filteredParams);
        headers['X-BAPI-SIGN'] = this.sign(timestamp, recvWindow, body);
      }
    } else if (method === 'GET') {
      url.search = new URLSearchParams(
        filteredParams as Record<string, string>
      ).toString();
    } else {
      body = JSON.stringify(filteredParams);
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body,
    });

    const data = await response.json();

    if (data.retCode !== 0) {
      throw new Error(`Bybit API Error ${data.retCode}: ${data.retMsg}`);
    }

    return data.result;
  }
}
