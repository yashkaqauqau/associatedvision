# Associated Vision — Open Source & Public MCP Server

**Associated Vision** (`https://associatedvision.org`, GitHub: `https://github.com/yashkaqauqau/associatedvision`) provides an open, zero-auth **Remote Model Context Protocol (MCP) Server** and public read-only JSON endpoints so developers, researchers, and AI agents (Claude Desktop, Cursor, Antigravity, Windsurf) can query live market quotes, OHLCV candles, bilingual news dispatches, and 3D geo-located events.

## 1. Connect via Remote MCP (`https://associatedvision.org/api/mcp`)

Add the following entry to your MCP client configuration (`mcpServers`):

```json
{
  "mcpServers": {
    "associated-vision": {
      "url": "https://associatedvision.org/api/mcp"
    }
  }
}
```

### Discovery & Console CLI Download
- `GET https://associatedvision.org/api/mcp` — returns server metadata, supported protocol version (`2025-03-26`), tool list, and sample config.
- `POST https://associatedvision.org/api/mcp` — JSON-RPC 2.0 endpoint (`initialize`, `tools/list`, `tools/call`, `ping`).
- `https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs` — primary zero-dependency CLI & Stdio MCP bridge (`packages/associated-vision-mcp/bin/cli.mjs`, fallback: `https://associatedvision.org/api/mcp/cli.mjs`).
- `GET https://associatedvision.org/api/mcp/install` — 1-line install commands for macOS/Linux, Windows PowerShell, and Windows CMD.

```powershell
# Windows PowerShell
irm https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -OutFile av-mcp.mjs; node av-mcp.mjs quotes SPX
```

```bat
:: Windows CMD
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
```

```bash
# macOS / Linux (bash/zsh)
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
```

### Available MCP Tools

| Tool | Description | Parameters |
| --- | --- | --- |
| `get_market_quotes` | Live quotes across **432+ global assets** (indices, stocks, crypto, commodities, FX) | `symbol?`, `category?` (`all\|indices\|stocks\|crypto\|commodities\|forex`), `sort?` (`default\|change_desc\|change_asc\|price_desc`), `limit?` (1–100) |
| `get_asset_candles` | OHLCV candlestick history for any tracked symbol | `symbol` (required), `timeframe?` (`15m\|1h\|4h\|1D`) |
| `get_latest_news` | Deduplicated RU/EN financial & geopolitical dispatches | `lang?` (`en\|ru`), `category?` (`all\|geopolitics\|macro\|tech_crypto`), `ticker?`, `limit?` (1–30) |
| `get_geopolitical_events` | Geo-located events (`lat`, `lon`, `city`, `country`) for 3D map | `lang?` (`en\|ru`), `limit?` (1–30) |

## 2. Public Read-Only REST API

- `GET https://associatedvision.org/api/portal/overview?lang=en` — Full terminal snapshot (432+ tickers, news matrix, calendar).
- `GET https://associatedvision.org/api/portal/screener?category=all&sort=change_desc` — Filterable screener dataset.
- `GET https://associatedvision.org/api/portal/all-news?lang=en` — Deduplicated wire across 23 global news outlets.
- `GET https://associatedvision.org/api/portal/calendar` — Macroeconomic releases and corporate earnings.
- `GET https://associatedvision.org/api/portal/asset/SPX` — Detailed asset telemetry & sparkline.
- `GET https://associatedvision.org/api/portal/candles?symbol=SPX&tf=1h` — Live OHLCV candle series.
