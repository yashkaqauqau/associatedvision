#!/usr/bin/env node
import readline from 'node:readline';

const VERSION = '1.0.0';
const DEFAULT_MCP_URL = 'https://associatedvision.org/api/mcp';
const MCP_URL = (process.env.AV_MCP_URL || DEFAULT_MCP_URL).trim();

function printHelp() {
  console.log(`associated-vision-mcp v${VERSION}
Zero-dependency CLI & Stdio MCP bridge for Associated Vision (${MCP_URL})

Usage:
  associated-vision-mcp serve              Start MCP Stdio bridge (for Claude/Cursor/Antigravity)
  associated-vision-mcp quotes [SYMBOL]    Fetch live quotes (e.g. SPX, BTC, NVDA, GOLD)
  associated-vision-mcp news [en|ru]       Fetch latest financial & geopolitical dispatches
  associated-vision-mcp radar [en|ru]      Fetch active 3D geo-located events
  associated-vision-mcp init               Print ready-to-paste MCP client config
  associated-vision-mcp --version          Print version
  associated-vision-mcp --help             Show this help`);
}

async function rpcCall(method, params = {}, id = 1) {
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${MCP_URL}`);
  }
  if (res.status === 202) return null;
  const data = await res.json();
  if (data?.error) {
    throw new Error(data.error.message || `JSON-RPC error ${data.error.code}`);
  }
  return data;
}

async function callTool(name, args = {}) {
  const res = await rpcCall('tools/call', { name, arguments: args });
  const text = res?.result?.content?.[0]?.text || '{}';
  return JSON.parse(text);
}

async function runServe() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } })}\n`
      );
      continue;
    }

    try {
      const res = await fetch(MCP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(msg),
      });
      if (res.status === 202) continue;
      const bodyText = await res.text();
      if (bodyText.trim()) {
        process.stdout.write(`${bodyText.trim()}\n`);
      }
    } catch (err) {
      if (msg?.id !== undefined) {
        process.stdout.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: msg.id,
            error: { code: -32603, message: err?.message || 'Upstream MCP error' },
          })}\n`
        );
      }
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = (args[0] || '').toLowerCase();

  if (cmd === '--version' || cmd === '-v') {
    console.log(`associated-vision-mcp ${VERSION}`);
    return;
  }

  if (cmd === '--help' || cmd === '-h') {
    printHelp();
    return;
  }

  if (cmd === 'init') {
    console.log(
      JSON.stringify(
        {
          mcpServers: {
            'associated-vision': {
              url: MCP_URL,
            },
            'associated-vision-stdio': {
              command: 'node',
              args: ['av-mcp.mjs', 'serve'],
            },
          },
        },
        null,
        2
      )
    );
    return;
  }

  if (cmd === 'serve' || (!cmd && !process.stdin.isTTY)) {
    await runServe();
    return;
  }

  if (!cmd) {
    printHelp();
    return;
  }

  if (cmd === 'quotes') {
    const symbol = args[1] ? args[1].toUpperCase() : undefined;
    const data = await callTool('get_market_quotes', {
      ...(symbol ? { symbol } : { limit: 15, sort: 'change_desc' }),
    });
    const rows = Array.isArray(data.assets) ? data.assets : [];
    if (rows.length === 0) {
      console.log(`No quotes found${symbol ? ` for ${symbol}` : ''}.`);
      return;
    }
    console.log(`Associated Vision Quotes (${data.totalTrackedAssets} tracked):\n`);
    for (const r of rows) {
      const sign = r.change24h >= 0 ? '+' : '';
      console.log(
        `${String(r.symbol).padEnd(10)} ${String(r.price).padStart(12)}   ${`${sign}${Number(r.change24h).toFixed(2)}%`.padStart(8)}   ${r.name}`
      );
    }
    return;
  }

  if (cmd === 'news') {
    const lang = args[1] === 'ru' ? 'ru' : 'en';
    const data = await callTool('get_latest_news', { lang, limit: 10 });
    const rows = Array.isArray(data.articles) ? data.articles : [];
    console.log(`Associated Vision News [${lang.toUpperCase()}] (${rows.length}):\n`);
    for (const a of rows) {
      console.log(`• [${a.category}] ${a.title}\n  ${a.url}`);
    }
    return;
  }

  if (cmd === 'radar') {
    const lang = args[1] === 'ru' ? 'ru' : 'en';
    const data = await callTool('get_geopolitical_events', { lang, limit: 10 });
    const rows = Array.isArray(data.events) ? data.events : [];
    console.log(`Associated Vision 3D Geo-Radar [${lang.toUpperCase()}] (${rows.length}):\n`);
    for (const ev of rows) {
      const loc = ev.geo?.city || ev.geo?.country || 'Global';
      console.log(`• [${loc}] ${ev.title}\n  ${ev.url}`);
    }
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  printHelp();
  process.exitCode = 1;
}

main().catch((err) => {
  console.error(`Error: ${err?.message || err}`);
  process.exitCode = 1;
});
