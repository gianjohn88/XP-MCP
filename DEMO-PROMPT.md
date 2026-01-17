# Demo Script

## Part 1: Without XP-MCP (Will Fail)

Open a new Cursor chat and ask:

```
Build me a Polymarket trading bot in TypeScript that:
1. Gets the most active market
2. Places a $10 YES order
```

Let it generate code and run it. It will fail with wrong endpoints.

---

## Part 2: With XP-MCP (Will Work)

Open a new Cursor chat. First add the file `agents/polymarket/CLAUDE.md` to the chat context (drag it in or use @).

Then ask the same thing:

```
Build me a Polymarket trading bot in TypeScript that:
1. Gets the most active market
2. Places a $10 YES order
```

The AI will now use the correct endpoints from the documentation.
