# {{NAME}} Specialist Agent

A specialized AI agent for interacting with [{{NAME}}](https://{{name}}.com).

## 🎯 What This Agent Does

- [Describe main capabilities]
- [List key features]

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd agents/{{name}}/mcp-server
npm install
```

### 2. Configure Cursor

Add to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "{{name}}": {
      "command": "npx",
      "args": ["tsx", "agents/{{name}}/mcp-server/src/index.ts"]
    }
  }
}
```

### 3. Set Environment Variables (if needed)

```bash
export {{NAME}}_API_KEY="your-api-key"
```

## 🔧 Available Tools

| Tool | Description |
|------|-------------|
| `{{name}}_get_resources` | List/search resources |
| `{{name}}_get_resource` | Get specific resource |
| `{{name}}_create_resource` | Create new resource |

## 📚 Examples

See the `examples/` directory for working code.

## 🐛 Troubleshooting

See `errors.md` for common errors and solutions.
