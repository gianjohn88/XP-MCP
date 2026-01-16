# Architecture

## Overview

Agent Specialists uses a modular architecture where each agent is self-contained with its own:

- **Context Document** (`CLAUDE.md`) - Complete API knowledge
- **MCP Server** - Live API access via tools
- **Examples** - Working code samples
- **Error Reference** - Common issues and solutions

```
┌─────────────────────────────────────────────────────────────┐
│                        Cursor IDE                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    AI Assistant                      │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │   │
│  │  │ .cursorrules│  │  CLAUDE.md  │  │  MCP Tools  │  │   │
│  │  │  (routing)  │  │  (context)  │  │  (actions)  │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      MCP Servers                            │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │   Polymarket    │  │    Solscan      │    ...           │
│  │   MCP Server    │  │   MCP Server    │                  │
│  │   (50+ tools)   │  │   (50+ tools)   │                  │
│  └────────┬────────┘  └────────┬────────┘                  │
└───────────┼─────────────────────┼───────────────────────────┘
            │                     │
            ▼                     ▼
┌─────────────────┐    ┌─────────────────┐
│   Polymarket    │    │    Solscan      │
│     APIs        │    │     APIs        │
└─────────────────┘    └─────────────────┘
```

## Components

### 1. Context Documents (`CLAUDE.md`)

Each agent has a comprehensive context document containing:

- **API Overview** - Base URLs, authentication
- **Complete Schemas** - TypeScript interfaces for all data types
- **Endpoint Reference** - All endpoints with parameters
- **Common Patterns** - Working code examples
- **DO NOT / ALWAYS Rules** - Prevent hallucinations

This document is injected into the AI's context when working with that API.

### 2. MCP Servers

Model Context Protocol servers provide:

- **Tools** - Functions the AI can call
- **Resources** - Data the AI can read
- **Live API Access** - Real-time data fetching

Each server includes:
- Rate limiting
- Caching
- Error handling
- Retry logic

### 3. Routing (`.cursorrules`)

The root `.cursorrules` file tells the AI:

- Which agents exist
- When to use each agent
- How to access agent knowledge

```
If user asks about Polymarket → Read agents/polymarket/CLAUDE.md
If user asks about Solana → Read agents/solscan/CLAUDE.md
```

## Data Flow

### Query Flow

```
1. User: "Get trending tokens on Solana"
           │
           ▼
2. AI reads .cursorrules
   → Identifies: Solana = Solscan agent
           │
           ▼
3. AI reads agents/solscan/CLAUDE.md
   → Gets API knowledge
           │
           ▼
4. AI calls solscan_token_trending tool
           │
           ▼
5. MCP Server makes API request
   → https://pro-api.solscan.io/v2.0/token/trending
           │
           ▼
6. Response returned to AI
           │
           ▼
7. AI formats and presents to user
```

### Context Injection

```
┌──────────────────────────────────────────┐
│              AI Context                   │
│  ┌────────────────────────────────────┐  │
│  │ System Prompt                      │  │
│  │ + .cursorrules (agent routing)     │  │
│  │ + CLAUDE.md (API knowledge)        │  │
│  │ + User conversation                │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘
```

## Agent Structure

Each agent follows this structure:

```
agents/{name}/
├── CLAUDE.md           # API knowledge (required)
├── README.md           # Usage documentation
├── errors.md           # Error reference
├── mcp-config.json     # MCP configuration
├── examples/           # Working code examples
│   ├── basic.ts
│   └── advanced.ts
└── mcp-server/         # MCP server implementation
    ├── package.json
    ├── tsconfig.json
    └── src/
        ├── index.ts    # Server entry point
        ├── clients/    # API clients
        ├── tools/      # Tool definitions
        └── resources/  # Resource definitions
```

## Design Principles

### 1. No Hallucination

Every endpoint, field, and pattern is documented. The AI only uses what's in `CLAUDE.md`.

### 2. Self-Contained

Each agent is independently usable. No cross-agent dependencies.

### 3. Production-Ready

MCP servers include:
- Rate limiting
- Caching
- Retry logic
- Error handling

### 4. Extensible

Adding a new agent requires:
1. Create directory structure
2. Write CLAUDE.md
3. Implement MCP server
4. Add to .cursorrules

## Security

### API Keys

- Never hardcode API keys
- Use environment variables
- Keys are passed to MCP servers via `env` config

### Rate Limiting

Each MCP server implements rate limiting to:
- Respect API limits
- Prevent abuse
- Handle 429 responses gracefully

### Caching

Responses are cached where appropriate:
- Token metadata: 5 minutes
- Prices: 30 seconds
- Static data: 1 hour
