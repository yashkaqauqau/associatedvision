# associated-vision-mcp

Zero-dependency CLI & Stdio MCP bridge for **Associated Vision** (`https://associatedvision.org`).

## Download & Run via Console (Zero `npm` Install Needed)

### Windows PowerShell (`irm`)
```powershell
irm https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -OutFile av-mcp.mjs; node av-mcp.mjs quotes SPX
node av-mcp.mjs news ru
```

### Windows CMD (`curl`)
```bat
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
```

### macOS / Linux (`curl`)
```bash
curl -fsSL https://raw.githubusercontent.com/yashkaqauqau/associatedvision/main/packages/associated-vision-mcp/bin/cli.mjs -o av-mcp.mjs && node av-mcp.mjs quotes SPX
node av-mcp.mjs news en
node av-mcp.mjs radar en
```

## Use as Local Stdio MCP Server (Claude Desktop / Cursor / Antigravity)

```json
{
  "mcpServers": {
    "associated-vision": {
      "command": "node",
      "args": ["/path/to/av-mcp.mjs", "serve"]
    }
  }
}
```
