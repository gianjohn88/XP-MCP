import { createClient, RedisClientType } from 'redis';

export class BaseClient {
  protected client: RedisClientType;
  protected connected = false;

  constructor(url: string) {
    this.client = createClient({ url });
  }

  async connect(): Promise<void> {
    if (!this.connected) {
      await this.client.connect();
      this.connected = true;
    }
  }

  async disconnect(): Promise<void> {
    if (this.connected) {
      await this.client.disconnect();
      this.connected = false;
    }
  }
}
