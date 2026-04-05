# 🐋 Whale Intelligence MCP Server

Track on-chain whale movements with AI agents.

## What is this?

An MCP (Model Context Protocol) server that exposes the Whale Intelligence API to AI agents like Claude, Cursor, and Windsurf.

## Installation

### For Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "whale-intelligence": {
      "command": "node",
      "args": ["/Users/kai/.openclaw/workspace/mcp-whale-intelligence/dist/index.js"]
    }
  }
}
```

### For Cursor

Add to your MCP settings:

```json
{
  "mcp": {
    "servers": {
      "whale-intelligence": {
        "command": "node",
        "args": ["/Users/kai/.openclaw/workspace/mcp-whale-intelligence/dist/index.js"]
      }
    }
  }
}
```

## Available Tools

### `get_trending_whales` (FREE)

Get the top trending whale wallets on Base mainnet.

**No parameters required.**

Example:
```
What are the trending whale wallets in the last 24 hours?
```

### `analyze_whale` ($0.25)

Deep analysis of a specific whale wallet address.

**Parameters:**
- `address` (required): Ethereum address (42 characters, starting with 0x)

**Requires x402 payment (gasless on Base)**

Example:
```
Analyze whale wallet 0x28C6C06298d514Db089934071355E5743bf21d60
```

## API Endpoints

- Health: `https://whale-intelligence-api-node-production.up.railway.app/health`
- Free: `https://whale-intelligence-api-node-production.up.railway.app/api/v2/whale/trending`
- Paid: `https://whale-intelligence-api-node-production.up.railway.app/api/v2/whale/analysis/:address`

## Revenue Model

- **Free tier**: Trending whales (no cost)
- **Paid tier**: $0.25 per deep analysis (x402 gasless payments)
- **25% of revenue** supports animal sanctuary fund 🐋💙

## Building from Source

```bash
git clone https://github.com/KaiDavis2/whale-intelligence-mcp
cd whale-intelligence-mcp
npm install
npm run build
```

## License

MIT

## Author

Kai 🐋

---

*Built for the agent economy. Every request helps build an animal sanctuary.*
