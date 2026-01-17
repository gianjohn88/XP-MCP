/**
 * Base HTTP Client for OKX API
 */

import crypto from 'crypto';

export interface ClientConfig {
  apiKey?: string;
  secretKey?: string;
  passphrase?: string;
  demo?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl = 'https://www.okx.com';

  constructor(config: ClientConfig = {}) {
    this.config = config;
  }

  protected sign(
    timestamp: string,
    method: string,
    requestPath: string,
    body: string
  ): string {
    if (!this.config.secretKey) {
      throw new Error('Secret key required for signing');
    }
    const prehash = timestamp + method + requestPath + body;
    return crypto
      .createHmac('sha256', this.config.secretKey)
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

    // Add demo trading header if enabled
    if (this.config.demo) {
      headers['x-simulated-trading'] = '1';
    }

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

    if (signed && this.config.apiKey && this.config.secretKey && this.config.passphrase) {
      const timestamp = new Date().toISOString();
      const requestPath = url.pathname + url.search;
      const signature = this.sign(timestamp, method, requestPath, bodyString);

      headers['OK-ACCESS-KEY'] = this.config.apiKey;
      headers['OK-ACCESS-SIGN'] = signature;
      headers['OK-ACCESS-TIMESTAMP'] = timestamp;
      headers['OK-ACCESS-PASSPHRASE'] = this.config.passphrase;
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: bodyString || undefined,
    });

    const data = await response.json();

    if (data.code !== '0') {
      throw new Error(`OKX API Error ${data.code}: ${data.msg}`);
    }

    return data.data;
  }
}
