# Associated Vision — Public MCP Server & CLI

Open, zero-auth **Model Context Protocol (MCP) Server**, standalone **CLI / Stdio bridge**, and developer integration examples for **Associated Vision** (`https://associatedvision.org`).

Query live quotes across **432+ global assets** (indices, stocks, crypto, commodities, FX), **OHLCV candlesticks**, deduplicated **RU / EN financial & geopolitical dispatches**, and **3D geo-located events** directly from Claude Desktop, Cursor, Windsurf, Antigravity, or your own scripts.

- **Portal:** https://associatedvision.org
- **Remote MCP Endpoint:** `https://associatedvision.org/api/mcp`
- **GitHub Repository:** https://github.com/yashkaqauqau/associatedvision
- **CLI Download (GitHub Raw):** `https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs`

## 1. Connect via Remote MCP (Zero Install)

Add to your MCP client (`mcpServers`):

```json
{
  "mcpServers": {
    "associated-vision": {
      "url": "https://associatedvision.org/api/mcp"
    }
  }
}
```

Ready-to-paste client configs are in [examples/mcp-configs/](./examples/mcp-configs/).

## 2. Console CLI & Local Stdio MCP Bridge

Requires only **Node.js 18+** (zero `npm` dependencies):

```powershell
# Windows PowerShell
irm https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -OutFile av-mcp.mjs; node av-mcp.mjs quotes SPX
```

```bat
:: Windows CMD
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
```

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
```

Run `node av-mcp.mjs serve` to use the CLI as a local Stdio MCP server.

## 3. Documentation & Developer Examples

- [OPEN_SOURCE_MCP.md](./OPEN_SOURCE_MCP.md) — Full MCP tools schema (`get_market_quotes`, `get_asset_candles`, `get_latest_news`, `get_geopolitical_events`) and public read-only REST API endpoints.
- [packages/associated-vision-mcp/README.md](./packages/associated-vision-mcp/README.md) — CLI command reference (`quotes`, `news`, `radar`, `init`, `serve`).
- [examples/node-client.mjs](./examples/node-client.mjs) — Zero-dependency Node.js JSON-RPC 2.0 integration example.
- [examples/python-client.py](./examples/python-client.py) — Zero-dependency Python 3 JSON-RPC 2.0 integration example.
- [examples/mcp-configs/](./examples/mcp-configs/) — Config templates for Claude Desktop, Cursor, Windsurf, and Antigravity.

## License

MIT — see [LICENSE](./LICENSE).
