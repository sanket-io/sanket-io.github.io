#!/usr/bin/env python3
"""Print a visitor report for the portfolio from GoatCounter.

Usage:
    export GOATCOUNTER_TOKEN="your-api-key"
    python3 scripts/visitors.py              # last 7 days
    python3 scripts/visitors.py --days 30    # last 30 days

GoatCounter is anonymous: this shows counts, pages, referrers, countries
and devices, never who a visitor is.
"""

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

DEFAULT_SITE = "sanket-io"
BAR_WIDTH = 30


def api_get(base, token, path, **params):
    url = f"{base}{path}"
    if params:
        url += "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(
        url,
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as e:
        if e.code == 401:
            sys.exit("Error: GoatCounter rejected the API key (401). Check GOATCOUNTER_TOKEN.")
        if e.code == 403:
            sys.exit("Error: the API key lacks permission to read statistics (403).")
        detail = e.read().decode(errors="replace").strip()[:300]
        sys.exit(f"Error: GoatCounter returned HTTP {e.code} for {path}." + (f"\n{detail}" if detail else ""))
    except urllib.error.URLError as e:
        sys.exit(f"Error: could not reach GoatCounter ({e.reason}).")
    time.sleep(0.3)  # stay under the 4 requests/second limit
    return data


def bar(n, top):
    return "█" * max(1, round(n / top * BAR_WIDTH)) if n else ""


def table(title, rows, total=None):
    print(f"\n{title}")
    print("─" * len(title))
    if not rows:
        print("  (no data yet)")
        return
    top = max(c for _, c in rows) or 1
    width = min(max(len(n) for n, _ in rows), 40)
    for name, count in rows:
        pct = f"{count / total * 100:4.0f}%" if total else ""
        print(f"  {name[:width]:<{width}}  {count:>5} {pct}  {bar(count, top)}")


def stat_rows(data, label_unknown="(unknown)"):
    return [((s.get("name") or label_unknown), s.get("count", 0)) for s in data.get("stats", [])]


def main():
    ap = argparse.ArgumentParser(description="Show who's been visiting the portfolio (anonymous counts).")
    ap.add_argument("--days", type=int, default=7, help="how many days back to report (default 7)")
    ap.add_argument("--site", default=os.environ.get("GOATCOUNTER_SITE", DEFAULT_SITE), help="GoatCounter site code")
    ap.add_argument("--limit", type=int, default=10, help="rows per table (max 100)")
    ap.add_argument("--base-url", help=argparse.SUPPRESS)  # for testing
    args = ap.parse_args()

    token = os.environ.get("GOATCOUNTER_TOKEN")
    if not token:
        sys.exit("Error: set GOATCOUNTER_TOKEN to your GoatCounter API key first.")

    base = (args.base_url or f"https://{args.site}.goatcounter.com").rstrip("/") + "/api/v0"
    now = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0) + timedelta(hours=1)
    start = now - timedelta(days=args.days)
    rng = {"start": start.strftime("%Y-%m-%dT%H:%M:%SZ"), "end": now.strftime("%Y-%m-%dT%H:%M:%SZ")}
    limit = max(1, min(args.limit, 100))

    total = api_get(base, token, "/stats/total", **rng)
    visitors = total.get("total", 0)

    print(f"Portfolio visitors · {args.site}.goatcounter.com")
    print(f"{start:%d %b %Y} → {now:%d %b %Y} ({args.days} day{"s" if args.days != 1 else ""})")
    print(f"\nTotal pageviews: {visitors}")

    days = [(s.get("day", "?"), s.get("daily", 0)) for s in total.get("stats", [])]
    table("Pageviews per day", days)

    hits = api_get(base, token, "/stats/hits", limit=limit, **rng)
    table("Top pages", [((h.get("path") or "/"), h.get("count", 0)) for h in hits.get("hits", [])], visitors)

    for page, title in [
        ("toprefs", "Where visitors came from"),
        ("locations", "Countries"),
        ("browsers", "Browsers"),
        ("systems", "Operating systems"),
        ("sizes", "Screen sizes"),
    ]:
        data = api_get(base, token, f"/stats/{page}", limit=limit, **rng)
        unknown = "(direct / no referrer)" if page == "toprefs" else "(unknown)"
        table(title, stat_rows(data, unknown), visitors)


if __name__ == "__main__":
    main()
