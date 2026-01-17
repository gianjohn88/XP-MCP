/**
 * Base HTTP Client for Coinbase Exchange API
 */

import crypto from 'crypto';

export interface ClientConfig {
  apiKey?: string;
  apiSecret?: string;
  passphrase?: string;
  sandbox?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.sandbox
      ? 'https://api-public.sandbox.exchange.coinbase.com'
      : 'https://api.exchange.coinbase.com';
  }

  protected sign(
    timestamp: string,
    method: string,
    requestPath: string,
    body: string
  ): string {
    if (!this.config.apiSecret) {
      throw new Error('API secret required for signing');
    }
    const prehash = timestamp + method + requestPath + body;
    const key = Buffer.from(this.config.apiSecret, 'base64');
    return crypto
      .createHmac('sha256', key)
      .update(prehash)
      .digest('base64');
  }

  protected async request<T>(options: {
    method?: string;
    path: string;
    params?: Record<string, unknown>;
    body?: Record<string, unknown>;
    signed?: boolean;
  }): Promise<T> {
    const { method = 'GET', path, params = {}, body, signed = false } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Add query params for GET requests
    if (method === 'GET' && Object.keys(params).length > 0) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    let bodyString = '';
    if (body && method !== 'GET') {
      bodyString = JSON.stringify(body);
    }

    if (signed && this.config.apiKey && this.config.apiSecret && this.config.passphrase) {
      const timestamp = (Date.now() / 1000).toString();
      const requestPath = url.pathname + url.search;
      const signature = this.sign(timestamp, method, requestPath, bodyString);

      headers['CB-ACCESS-KEY'] = this.config.apiKey;
      headers['CB-ACCESS-SIGN'] = signature;
      headers['CB-ACCESS-TIMESTAMP'] = timestamp;
      headers['CB-ACCESS-PASSPHRASE'] = this.config.passphrase;
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: bodyString || undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(`Coinbase API Error ${response.status}: ${error.message || JSON.stringify(error)}`);
    }

    // Handle empty responses
    const text = await response.text();
    if (!text) return {} as T;

    return JSON.parse(text);
  }
}
