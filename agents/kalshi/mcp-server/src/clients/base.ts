/**
 * Base HTTP Client for Kalshi API
 */

import * as crypto from 'crypto';

export interface ClientConfig {
  apiKeyId?: string;
  privateKey?: string;
  demo?: boolean;
}

export class BaseClient {
  protected config: ClientConfig;
  protected baseUrl: string;

  constructor(config: ClientConfig = {}) {
    this.config = config;
    this.baseUrl = config.demo
      ? 'https://demo-api.kalshi.co/trade-api/v2'
      : 'https://trading-api.kalshi.com/trade-api/v2';
  }

  protected generateSignature(timestamp: string, method: string, path: string): string {
    if (!this.config.privateKey) {
      throw new Error('Private key required for authenticated requests');
    }

    const message = timestamp + method.toUpperCase() + path;
    const sign = crypto.createSign('SHA256');
    sign.update(message);
    return sign.sign(this.config.privateKey, 'base64');
  }

  protected async request<T>(options: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    params?: Record<string, unknown>;
    body?: Record<string, unknown>;
    authenticated?: boolean;
  }): Promise<T> {
    const { method, path, params = {}, body, authenticated = false } = options;

    const url = new URL(`${this.baseUrl}${path}`);
    
    // Add query params for GET requests
    if (method === 'GET') {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    // Add authentication headers
    if (authenticated && this.config.apiKeyId && this.config.privateKey) {
      const timestamp = Math.floor(Date.now() / 1000).toString();
      const signature = this.generateSignature(timestamp, method, path);
      
      headers['KALSHI-ACCESS-KEY'] = this.config.apiKeyId;
      headers['KALSHI-ACCESS-SIGNATURE'] = signature;
      headers['KALSHI-ACCESS-TIMESTAMP'] = timestamp;
    }

    const response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(`Kalshi API Error ${response.status}: ${error.error || error.message || JSON.stringify(error)}`);
    }

    return response.json();
  }
}
