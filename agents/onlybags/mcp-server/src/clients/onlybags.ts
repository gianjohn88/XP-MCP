import { BaseClient } from "./base.js";

export class OnlyBagsClient extends BaseClient {
  constructor(apiKey?: string) {
    super({ apiKey });
  }

  async getPortfolios(params?: { limit?: number }): Promise<any[]> {
    return this.request({ method: 'GET', path: '/v1/portfolios', params });
  }

  async getPortfolio(id: string): Promise<any> {
    return this.request({ method: 'GET', path: `/v1/portfolios/${id}` });
  }

  async getPortfolioHistory(id: string, params?: { period?: string }): Promise<any[]> {
    return this.request({ method: 'GET', path: `/v1/portfolios/${id}/history`, params });
  }

  async getTraders(params?: { limit?: number }): Promise<any[]> {
    return this.request({ method: 'GET', path: '/v1/traders', params });
  }

  async getTrader(id: string): Promise<any> {
    return this.request({ method: 'GET', path: `/v1/traders/${id}` });
  }

  async getLeaderboard(params?: { period?: string; limit?: number }): Promise<any[]> {
    return this.request({ method: 'GET', path: '/v1/leaderboard', params });
  }

  async getTrades(params?: { limit?: number }): Promise<any[]> {
    return this.request({ method: 'GET', path: '/v1/trades', params });
  }

  async getPositions(): Promise<any[]> {
    return this.request({ method: 'GET', path: '/v1/positions' });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try {
      await this.getLeaderboard({ limit: 1 });
      return { status: 'healthy', latency: Date.now() - start };
    } catch {
      return { status: 'unhealthy', latency: Date.now() - start };
    }
  }
}
