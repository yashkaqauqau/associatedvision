#!/usr/bin/env node
/**
 * Zero-dependency Node.js 18+ example client for the Associated Vision Public MCP Server.
 * Run: node examples/node-client.mjs
 */

const MCP_URL = process.env.AV_MCP_URL || 'https://associatedvision.org/api/mcp';

async function rpc(method, params = {}, id = 1) {
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${MCP_URL}`);
  }
  const data = await res.json();
  if (data.error) {
    throw new Error(`MCP error ${data.error.code}: ${data.error.message}`);
  }
  return data.result;
}

async function main() {
  const init = await rpc('initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'associated-vision-example-node', version: '1.0.0' },
  }, 1);
  console.log('Connected:', init.serverInfo, '| Protocol:', init.protocolVersion);

  const toolsList = await rpc('tools/list', {}, 2);
  console.log('Available tools:', toolsList.tools.map((t) => t.name).join(', '));

  const quotesRes = await rpc('tools/call', {
    name: 'get_market_quotes',
    arguments: { symbol: 'SPX' },
  }, 3);
  const quotes = JSON.parse(quotesRes.content[0].text);
  console.log('SPX quote:', quotes.assets[0]);

  const newsRes = await rpc('tools/call', {
    name: 'get_latest_news',
    arguments: { lang: 'en', limit: 3 },
  }, 4);
  const news = JSON.parse(newsRes.content[0].text);
  console.log('Latest EN news:', news.articles.map((a) => a.title));

  const radarRes = await rpc('tools/call', {
    name: 'get_geopolitical_events',
    arguments: { lang: 'en', limit: 3 },
  }, 5);
  const radar = JSON.parse(radarRes.content[0].text);
  console.log('Geo-radar events:', radar.events.map((e) => ({ title: e.title, geo: e.geo })));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
