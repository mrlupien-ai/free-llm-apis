"""Zero-dependency Python client for the public llms.free REST API (https://llms.free/data)."""
from __future__ import annotations

import json
from typing import Any
from urllib.parse import urlencode
from urllib.request import Request, urlopen

DEFAULT_BASE = "https://llms.free"
__version__ = "1.0.0"


def _request_json(path: str, params: dict[str, Any] | None = None, base: str = DEFAULT_BASE) -> dict[str, Any]:
    clean = {k: str(v) for k, v in (params or {}).items() if v is not None and v != ""}
    qs = f"?{urlencode(clean)}" if clean else ""
    url = f"{base.rstrip('/')}{path}{qs}"
    req = Request(
        url,
        headers={
            "Accept": "application/json",
            "User-Agent": f"llms-free-pypi/{__version__} (+https://llms.free)",
        },
    )
    with urlopen(req, timeout=12) as resp:
        return json.loads(resp.read().decode("utf-8"))


def get_providers(
    *,
    status: str | None = None,
    no_card: bool | None = None,
    no_phone: bool | None = None,
    openai: bool | None = None,
    q: str | None = None,
    base: str = DEFAULT_BASE,
) -> dict[str, Any]:
    return _request_json(
        "/api/v1/providers",
        {
            "status": status,
            "noCard": None if no_card is None else str(no_card).lower(),
            "noPhone": None if no_phone is None else str(no_phone).lower(),
            "openai": None if openai is None else str(openai).lower(),
            "q": q,
        },
        base=base,
    )


def get_models(
    *,
    max_vram: float | None = None,
    license: str | None = None,
    capability: str | None = None,
    q: str | None = None,
    base: str = DEFAULT_BASE,
) -> dict[str, Any]:
    return _request_json(
        "/api/v1/models",
        {
            "maxVram": max_vram,
            "license": license,
            "capability": capability,
            "q": q,
        },
        base=base,
    )


def get_status(*, base: str = DEFAULT_BASE) -> dict[str, Any]:
    return _request_json("/api/v1/status", base=base)
