"""CLI entrypoint for llms-free (https://llms.free)."""
from __future__ import annotations

import argparse
import json
import sys
from typing import Sequence

from . import __version__, get_models, get_providers, get_status


def _print_table(headers: Sequence[str], rows: Sequence[Sequence[str]]) -> None:
    widths = [
        max(len(h), *(len(str(r[i])) for r in rows)) if rows else len(h)
        for i, h in enumerate(headers)
    ]
    fmt = lambda cols: "  ".join(str(c).ljust(widths[i]) for i, c in enumerate(cols))
    print(fmt(headers))
    print("  ".join("-" * w for w in widths))
    for r in rows:
        print(fmt(r))


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="llms-free",
        description="Daily-verified Free LLM APIs, live uptime probes, and local open-weight models (https://llms.free).",
    )
    parser.add_argument("-v", "--version", action="version", version=f"%(prog)s {__version__}")
    sub = parser.add_subparsers(dest="command")

    p_prov = sub.add_parser("providers", help="List verified free LLM APIs")
    p_prov.add_argument("--all", action="store_true", help="Include trial, paid-only, and retired tiers")
    p_prov.add_argument("--no-phone", action="store_true", help="Only providers without phone verification")
    p_prov.add_argument("--q", help="Search query")
    p_prov.add_argument("--json", action="store_true", help="Output raw JSON")

    p_mod = sub.add_parser("models", help="List open-weight local models")
    p_mod.add_argument("--vram", type=float, help="Max Q4 VRAM in GB (8K context)")
    p_mod.add_argument("--capability", help="Filter by capability (coding, vision, tools)")
    p_mod.add_argument("--license", help="Filter by license (e.g. apache, mit)")
    p_mod.add_argument("--json", action="store_true", help="Output raw JSON")

    p_stat = sub.add_parser("status", help="Live 30-minute uptime & latency status")
    p_stat.add_argument("--json", action="store_true", help="Output raw JSON")

    args = parser.parse_args(argv)
    cmd = args.command or "providers"

    if cmd == "providers":
        data = get_providers(
            status=None if getattr(args, "all", False) else "verified",
            no_phone=True if getattr(args, "no_phone", False) else None,
            q=getattr(args, "q", None),
        )
        if getattr(args, "json", False):
            print(json.dumps(data, indent=2))
            return 0
        rows = [
            [
                p["name"],
                (p.get("limits") or {}).get("unitNote") or p.get("quotaNote") or "See docs",
                "Phone" if p.get("noPhoneRequired") is False else "No phone",
                p.get("baseUrl") or "-",
                p.get("consoleUrl") or p.get("docsUrl") or "-",
            ]
            for p in data.get("providers", [])
        ]
        print(f"\nllms.free — {len(rows)} Free LLM APIs (verified live)\n")
        _print_table(["PROVIDER", "FREE LIMIT", "PHONE", "BASE URL", "GET KEY / DOCS"], rows)
        print("\nInteractive filters & playground: https://llms.free\n")
        return 0

    if cmd == "models":
        data = get_models(max_vram=args.vram, capability=args.capability, license=args.license)
        if args.json:
            print(json.dumps(data, indent=2))
            return 0
        rows = [
            [m["name"], f"{m['paramsB']}B", f"{m['q4Vram8kGb']} GB", m["license"], m["ollamaCommand"]]
            for m in data.get("models", [])
        ]
        print(f"\nllms.free — {len(rows)} Open-Weight Local Models\n")
        _print_table(["MODEL", "SIZE", "Q4 VRAM (8K)", "LICENSE", "OLLAMA COMMAND"], rows)
        print("\nExact VRAM math: https://llms.free/tools/llm-vram-calculator\n")
        return 0

    if cmd == "status":
        data = get_status()
        if args.json:
            print(json.dumps(data, indent=2))
            return 0
        rows = [
            [
                p["name"],
                p["status"].upper(),
                f"{p['medianLatency24hMs']} ms" if p.get("medianLatency24hMs") else "-",
                f"{p['uptimeRecentPct']}%" if p.get("uptimeRecentPct") is not None else "-",
                p["docsUrl"],
            ]
            for p in data.get("providers", [])
        ]
        print(f"\nllms.free — Live 30-Minute API Status ({data['operationalCount']}/{data['count']} operational)\n")
        _print_table(["PROVIDER", "STATUS", "24H MEDIAN", "UPTIME", "DOCS"], rows)
        print("\nFull 90-day timeline: https://llms.free/status\n")
        return 0

    return 1


if __name__ == "__main__":
    sys.exit(main())
