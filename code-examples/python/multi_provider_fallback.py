"""
Automatic HTTP 429 Multi-Provider Fallback across Verified Free LLM APIs.

When one free tier hits its per-minute or daily ceiling (HTTP 429), this router
automatically fails over to the next configured OpenAI-compatible free provider.

Full limits & live uptime: https://llms.free/status
"""
import os
from openai import OpenAI, RateLimitError, APIStatusError

PROVIDERS = [
    {
        "name": "Groq",
        "base_url": "https://api.groq.com/openai/v1",
        "api_key": os.environ.get("GROQ_API_KEY"),
        "model": "openai/gpt-oss-20b",
    },
    {
        "name": "OpenRouter (:free)",
        "base_url": "https://openrouter.ai/api/v1",
        "api_key": os.environ.get("OPENROUTER_API_KEY"),
        "model": "google/gemma-4-31b-it:free",
    },
    {
        "name": "Z.AI (GLM Flash)",
        "base_url": "https://api.z.ai/api/paas/v4",
        "api_key": os.environ.get("ZAI_API_KEY"),
        "model": "glm-4.7-flash",
    },
    {
        "name": "OVHcloud EU (Keyless 2 RPM)",
        "base_url": "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
        "api_key": os.environ.get("OVH_AI_ENDPOINTS_ACCESS_TOKEN", "anonymous"),
        "model": "gpt-oss-20b",
    },
]


def ask_with_fallback(prompt: str) -> tuple[str, str]:
    last_error = None
    for p in PROVIDERS:
        if not p["api_key"]:
            continue
        client = OpenAI(base_url=p["base_url"], api_key=p["api_key"])
        try:
            res = client.chat.completions.create(
                model=p["model"],
                messages=[{"role": "user", "content": prompt}],
                max_tokens=300,
            )
            return p["name"], res.choices[0].message.content or ""
        except (RateLimitError, APIStatusError) as err:
            print(f"[fallback] {p['name']} returned {getattr(err, 'status_code', 'error')}, trying next...")
            last_error = err
    raise RuntimeError(f"All free providers failed. Last error: {last_error}")


if __name__ == "__main__":
    provider_used, reply = ask_with_fallback("Explain HTTP 429 exponential backoff in two sentences.")
    print(f"Answered by {provider_used}:\n{reply}")
