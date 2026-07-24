"""
Wraps the call to the LLM that does the actual skill extraction.

Supports two providers, chosen via config.LLM_PROVIDER (env var LLM_PROVIDER):
  - "groq"      (default): free, no credit card, OpenAI-compatible API
  - "anthropic": paid, used if/when you have Anthropic API access

Both providers are imported lazily inside their own function so you only
need the SDK for whichever provider you're actually using installed.
"""
import json

import config
from utils.helpers import extract_json_block


class LLMExtractionError(Exception):
    pass


def _load_prompt_template() -> str:
    with open(config.JD_EXTRACTION_PROMPT_PATH, "r", encoding="utf-8") as f:
        return f.read()


def build_prompt(jd_text: str) -> str:
    template = _load_prompt_template()
    truncated = jd_text[: config.MAX_JD_TEXT_CHARS]
    return template.replace("{jd_text}", truncated)


def _call_anthropic(prompt: str) -> str:
    import anthropic

    if not config.ANTHROPIC_API_KEY:
        raise LLMExtractionError(
            "ANTHROPIC_API_KEY is not set. Export it or add it to a .env file."
        )

    client = anthropic.Anthropic(api_key=config.ANTHROPIC_API_KEY)

    response = client.messages.create(
        model=config.LLM_MODEL,
        max_tokens=config.LLM_MAX_TOKENS,
        temperature=config.LLM_TEMPERATURE,
        messages=[{"role": "user", "content": prompt}],
    )

    text_parts = [block.text for block in response.content if block.type == "text"]
    if not text_parts:
        raise LLMExtractionError("Anthropic response contained no text content.")

    return "\n".join(text_parts)


def _call_groq(prompt: str) -> str:
    from groq import Groq

    if not config.GROQ_API_KEY:
        raise LLMExtractionError(
            "GROQ_API_KEY is not set. Get a free key at https://console.groq.com "
            "and add it to your .env file."
        )

    client = Groq(api_key=config.GROQ_API_KEY)

    response = client.chat.completions.create(
        model=config.LLM_MODEL,
        max_tokens=config.LLM_MAX_TOKENS,
        temperature=config.LLM_TEMPERATURE,
        messages=[{"role": "user", "content": prompt}],
        # Groq supports OpenAI-style JSON mode on this model; the prompt
        # already demands "return only JSON" too, so this is a second guardrail.
        response_format={"type": "json_object"},
    )

    content = response.choices[0].message.content
    if not content:
        raise LLMExtractionError("Groq response contained no text content.")

    return content


_PROVIDERS = {
    "anthropic": _call_anthropic,
    "groq": _call_groq,
}


def call_llm(prompt: str) -> str:
    """Send the prompt to whichever provider is configured and return raw text."""
    provider_fn = _PROVIDERS.get(config.LLM_PROVIDER)
    if provider_fn is None:
        raise LLMExtractionError(
            f"Unknown LLM_PROVIDER '{config.LLM_PROVIDER}'. "
            f"Valid options: {', '.join(_PROVIDERS.keys())}"
        )
    return provider_fn(prompt)


def extract_skills_from_jd(jd_text: str) -> dict:
    """
    Full round trip: build prompt -> call LLM -> parse JSON.
    Returns the raw parsed dict (not yet normalized/validated against the
    full shared schema — that happens in post_processor.py).
    """
    prompt = build_prompt(jd_text)
    raw_response = call_llm(prompt)

    try:
        json_block = extract_json_block(raw_response)
        return json.loads(json_block)
    except (ValueError, json.JSONDecodeError) as e:
        raise LLMExtractionError(
            f"Could not parse LLM response as JSON: {e}\nRaw response:\n{raw_response}"
        ) from e
