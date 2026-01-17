import { BaseClient } from "./base.js";

export class RedditClient extends BaseClient {
  async getSubreddit(name: string): Promise<any> { return this.request({ method: 'GET', path: `/r/${name}/about` }); }
  async getPosts(subreddit: string, sort = 'hot', limit = 25): Promise<any> { return this.request({ method: 'GET', path: `/r/${subreddit}/${sort}`, params: { limit } }); }
  async getPost(id: string): Promise<any> { return this.request({ method: 'GET', path: `/comments/${id}` }); }
  async getComments(postId: string): Promise<any> { return this.request({ method: 'GET', path: `/comments/${postId}` }); }
  async search(query: string, limit = 25): Promise<any> { return this.request({ method: 'GET', path: '/search', params: { q: query, limit } }); }
  async getUser(username: string): Promise<any> { return this.request({ method: 'GET', path: `/user/${username}/about` }); }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.getSubreddit('announcements'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
