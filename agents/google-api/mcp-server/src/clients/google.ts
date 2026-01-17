import { BaseClient } from "./base.js";

export class GoogleClient extends BaseClient {
  async driveList(pageSize = 10): Promise<any> {
    return this.request(`https://www.googleapis.com/drive/v3/files?pageSize=${pageSize}`);
  }
  async driveGet(fileId: string): Promise<any> {
    return this.request(`https://www.googleapis.com/drive/v3/files/${fileId}`);
  }
  async sheetsGet(spreadsheetId: string, range: string): Promise<any> {
    return this.request(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}`);
  }
  async sheetsUpdate(spreadsheetId: string, range: string, values: unknown[][]): Promise<any> {
    return this.request(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?valueInputOption=USER_ENTERED`, {
      method: 'PUT',
      body: JSON.stringify({ values }),
    });
  }
  async docsGet(documentId: string): Promise<any> {
    return this.request(`https://docs.googleapis.com/v1/documents/${documentId}`);
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('https://www.googleapis.com/drive/v3/about?fields=user'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
