#!/usr/bin/env python3
"""
Zero-dependency Python 3 example client for the Associated Vision Public MCP Server.
Run: python examples/python-client.py
"""

import json
import os
import urllib.request

MCP_URL = os.environ.get("AV_MCP_URL", "https://associatedvision.org/api/mcp")


def mcp_call(method: str, params: dict | None = None, req_id: int = 1) -> dict:
    payload = json.dumps({
        "jsonrpc": "2.0",
        "id": req_id,
        "method": method,
        "params": params or {},
    }).encode("utf-8")
    req = urllib.request.Request(
        MCP_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        body = json.loads(resp.read().decode("utf-8"))
    if "error" in body:
        raise RuntimeError(f"MCP error {body['error']}")
    return body["result"]


def main() -> None:
    for sym in ("BTC", "SPX"):
        res = mcp_call("tools/call", {"name": "get_market_quotes", "arguments": {"symbol": sym}}, 1)
        data = json.loads(res["content"][0]["text"])
        asset = data["assets"][0]
        print(f"{asset['symbol']}: {asset['price']} ({asset['change24h']:+.2f}%)")

    news_res = mcp_call("tools/call", {"name": "get_latest_news", "arguments": {"lang": "en", "limit": 3}}, 2)
    news = json.loads(news_res["content"][0]["text"])
    for item in news["articles"]:
        print(f"- [{item['category']}] {item['title']}")


if __name__ == "__main__":
    main()
