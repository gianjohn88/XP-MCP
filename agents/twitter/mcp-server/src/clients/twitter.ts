import { BaseClient } from "./base.js";

export class TwitterClient extends BaseClient {
  constructor(bearerToken: string) { super(bearerToken); }

  async postTweet(text: string): Promise<any> {
    return this.request({ method: 'POST', path: '/tweets', body: { text } });
  }

  async getTweet(id: string): Promise<any> {
    return this.request({ method: 'GET', path: `/tweets/${id}`, params: { 'tweet.fields': 'created_at,public_metrics,author_id' } });
  }

  async deleteTweet(id: string): Promise<any> {
    return this.request({ method: 'DELETE', path: `/tweets/${id}` });
  }

  async searchTweets(query: string, maxResults = 10): Promise<any> {
    return this.request({ method: 'GET', path: '/tweets/search/recent', params: { query, max_results: maxResults, 'tweet.fields': 'created_at,public_metrics' } });
  }

  async getUser(id: string): Promise<any> {
    return this.request({ method: 'GET', path: `/users/${id}`, params: { 'user.fields': 'description,public_metrics,profile_image_url' } });
  }

  async getUserByUsername(username: string): Promise<any> {
    return this.request({ method: 'GET', path: `/users/by/username/${username}`, params: { 'user.fields': 'description,public_metrics,profile_image_url' } });
  }

  async getUserTweets(userId: string, maxResults = 10): Promise<any> {
    return this.request({ method: 'GET', path: `/users/${userId}/tweets`, params: { max_results: maxResults } });
  }

  async getFollowers(userId: string, maxResults = 100): Promise<any> {
    return this.request({ method: 'GET', path: `/users/${userId}/followers`, params: { max_results: maxResults } });
  }

  async getFollowing(userId: string, maxResults = 100): Promise<any> {
    return this.request({ method: 'GET', path: `/users/${userId}/following`, params: { max_results: maxResults } });
  }

  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.getUserByUsername('twitter'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
