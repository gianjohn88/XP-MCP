import { BaseClient } from "./base.js";

export class GitHubClient extends BaseClient {
  async getRepo(owner: string, repo: string): Promise<any> { return this.request(`/repos/${owner}/${repo}`); }
  async listRepos(username: string): Promise<any> { return this.request(`/users/${username}/repos`); }
  async getIssues(owner: string, repo: string): Promise<any> { return this.request(`/repos/${owner}/${repo}/issues`); }
  async createIssue(owner: string, repo: string, title: string, body?: string): Promise<any> {
    return this.request(`/repos/${owner}/${repo}/issues`, { method: 'POST', body: JSON.stringify({ title, body }), headers: { 'Content-Type': 'application/json' } });
  }
  async getPullRequests(owner: string, repo: string): Promise<any> { return this.request(`/repos/${owner}/${repo}/pulls`); }
  async createPullRequest(owner: string, repo: string, title: string, head: string, base: string, body?: string): Promise<any> {
    return this.request(`/repos/${owner}/${repo}/pulls`, { method: 'POST', body: JSON.stringify({ title, head, base, body }), headers: { 'Content-Type': 'application/json' } });
  }
  async getUser(username: string): Promise<any> { return this.request(`/users/${username}`); }
  async searchRepos(query: string): Promise<any> { return this.request(`/search/repositories?q=${encodeURIComponent(query)}`); }
  async getContents(owner: string, repo: string, path: string): Promise<any> { return this.request(`/repos/${owner}/${repo}/contents/${path}`); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/rate_limit'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
