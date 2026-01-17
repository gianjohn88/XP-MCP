export const TOOLS = [
  { name: "gcal_list_events", description: "List calendar events.", inputSchema: { type: "object", properties: { calendarId: { type: "string" }, maxResults: { type: "number" } } } },
  { name: "gcal_get_event", description: "Get event details.", inputSchema: { type: "object", properties: { calendarId: { type: "string" }, eventId: { type: "string" } }, required: ["calendarId", "eventId"] } },
  { name: "gcal_create_event", description: "Create an event.", inputSchema: { type: "object", properties: { calendarId: { type: "string" }, summary: { type: "string" }, startDateTime: { type: "string" }, endDateTime: { type: "string" } }, required: ["calendarId", "summary", "startDateTime", "endDateTime"] } },
  { name: "gcal_update_event", description: "Update an event.", inputSchema: { type: "object", properties: { calendarId: { type: "string" }, eventId: { type: "string" }, updates: { type: "object" } }, required: ["calendarId", "eventId", "updates"] } },
  { name: "gcal_delete_event", description: "Delete an event.", inputSchema: { type: "object", properties: { calendarId: { type: "string" }, eventId: { type: "string" } }, required: ["calendarId", "eventId"] } },
  { name: "gcal_list_calendars", description: "List calendars.", inputSchema: { type: "object", properties: {} } },
  { name: "gcal_freebusy", description: "Check availability.", inputSchema: { type: "object", properties: { timeMin: { type: "string" }, timeMax: { type: "string" }, calendarIds: { type: "array" } }, required: ["timeMin", "timeMax", "calendarIds"] } },
  { name: "gcal_health_check", description: "Check API health.", inputSchema: { type: "object", properties: {} } },
];
