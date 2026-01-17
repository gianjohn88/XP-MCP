#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema, ListResourcesRequestSchema, ReadResourceRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { CalendarClient } from "./clients/index.js";
import { TOOLS } from "./tools/index.js";
import { RESOURCES } from "./resources/index.js";

const client = new CalendarClient(process.env.GOOGLE_ACCESS_TOKEN || '');
const server = new Server({ name: "google-calendar-mcp", version: "1.0.0" }, { capabilities: { tools: {}, resources: {} } });

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  try {
    let result: unknown;
    switch (name) {
      case "gcal_list_events": result = await client.listEvents(args?.calendarId as string, args?.maxResults as number); break;
      case "gcal_get_event": result = await client.getEvent(args?.calendarId as string, args?.eventId as string); break;
      case "gcal_create_event": result = await client.createEvent(args?.calendarId as string, { summary: args?.summary as string, start: { dateTime: args?.startDateTime as string }, end: { dateTime: args?.endDateTime as string } }); break;
      case "gcal_update_event": result = await client.updateEvent(args?.calendarId as string, args?.eventId as string, args?.updates as Record<string, unknown>); break;
      case "gcal_delete_event": await client.deleteEvent(args?.calendarId as string, args?.eventId as string); result = { success: true }; break;
      case "gcal_list_calendars": result = await client.listCalendars(); break;
      case "gcal_freebusy": result = await client.freeBusy(args?.timeMin as string, args?.timeMax as string, (args?.calendarIds as string[]).map(id => ({ id }))); break;
      case "gcal_health_check": result = await client.healthCheck(); break;
      default: throw new Error(`Unknown tool: ${name}`);
    }
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  } catch (error) { return { content: [{ type: "text", text: JSON.stringify({ error: String(error) }) }], isError: true }; }
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({ resources: RESOURCES }));
server.setRequestHandler(ReadResourceRequestSchema, async (req) => {
  if (req.params.uri === "gcal://info") return { contents: [{ uri: req.params.uri, mimeType: "application/json", text: JSON.stringify({ name: "Google Calendar API", docs: "https://developers.google.com/calendar/api/guides/overview" }) }] };
  throw new Error("Unknown resource");
});

async function main() { await server.connect(new StdioServerTransport()); console.error("Google Calendar MCP Server running"); }
main().catch(console.error);
