"""
OpenAI Python SDK Quickstart for Free LLM APIs (verified on https://llms.free).

Install:
    pip install openai

Run (Groq example):
    export GROQ_API_KEY="gsk_..."
    python openai_sdk_quickstart.py
"""
import os
from openai import OpenAI

# Swap any of the verified OpenAI-compatible presets below:
PRESETS = {
    "groq": {
        "base_url": "https://api.groq.com/openai/v1",
        "api_key": os.environ.get("GROQ_API_KEY", ""),
        "model": "openai/gpt-oss-20b",
    },
    "openrouter": {
        "base_url": "https://openrouter.ai/api/v1",
        "api_key": os.environ.get("OPENROUTER_API_KEY", ""),
        "model": "google/gemma-4-31b-it:free",
    },
    "z-ai": {
        "base_url": "https://api.z.ai/api/paas/v4",
        "api_key": os.environ.get("ZAI_API_KEY", ""),
        "model": "glm-4.7-flash",
    },
    "ovhcloud": {
        # Keyless anonymous EU tier (2 RPM/IP/model, no API key required)
        "base_url": "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
        "api_key": os.environ.get("OVH_AI_ENDPOINTS_ACCESS_TOKEN", "anonymous"),
        "model": "gpt-oss-20b",
    },
}

PROVIDER = os.environ.get("LLM_PROVIDER", "groq")
cfg = PRESETS[PROVIDER]

client = OpenAI(base_url=cfg["base_url"], api_key=cfg["api_key"])

response = client.chat.completions.create(
    model=cfg["model"],
    messages=[
        {"role": "system", "content": "Be concise and return working code."},
        {"role": "user", "content": "Write a 3-line Python function to chunk a list."},
    ],
    temperature=0.3,
)

print(response.choices[0].message.content)
