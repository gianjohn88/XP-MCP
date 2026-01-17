import { BaseClient } from "./base.js";

export class CalendarClient extends BaseClient {
  async listEvents(calendarId = 'primary', maxResults = 10): Promise<any> {
    return this.request(`/calendars/${calendarId}/events?maxResults=${maxResults}&orderBy=startTime&singleEvents=true&timeMin=${new Date().toISOString()}`);
  }
  async getEvent(calendarId: string, eventId: string): Promise<any> {
    return this.request(`/calendars/${calendarId}/events/${eventId}`);
  }
  async createEvent(calendarId: string, event: { summary: string; start: { dateTime: string }; end: { dateTime: string } }): Promise<any> {
    return this.request(`/calendars/${calendarId}/events`, { method: 'POST', body: JSON.stringify(event) });
  }
  async updateEvent(calendarId: string, eventId: string, event: Record<string, unknown>): Promise<any> {
    return this.request(`/calendars/${calendarId}/events/${eventId}`, { method: 'PATCH', body: JSON.stringify(event) });
  }
  async deleteEvent(calendarId: string, eventId: string): Promise<void> {
    await fetch(`${this.baseUrl}/calendars/${calendarId}/events/${eventId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${this.token}` },
    });
  }
  async listCalendars(): Promise<any> { return this.request('/users/me/calendarList'); }
  async freeBusy(timeMin: string, timeMax: string, items: { id: string }[]): Promise<any> {
    return this.request('/freeBusy', { method: 'POST', body: JSON.stringify({ timeMin, timeMax, items }) });
  }
  async healthCheck(): Promise<{ status: string; latency: number }> {
    const start = Date.now();
    try { await this.request('/users/me/calendarList?maxResults=1'); return { status: 'healthy', latency: Date.now() - start }; }
    catch { return { status: 'unhealthy', latency: Date.now() - start }; }
  }
}
