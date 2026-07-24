"""Central configuration for JD Analytics. Reads secrets from environment."""
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()  # picks up a local .env file if present, without overwriting real env vars

BASE_DIR = Path(__file__).resolve().parent

INPUT_DIR = BASE_DIR / "input"
OUTPUT_DIR = BASE_DIR / "output"
PROMPTS_DIR = BASE_DIR / "prompts"

JD_EXTRACTION_PROMPT_PATH = PROMPTS_DIR / "jd_extraction_prompt.txt"
DEFAULT_OUTPUT_PATH = OUTPUT_DIR / "extracted_jd.json"

# --- LLM provider settings ---
# "groq" is the default because it's free (no credit card) and fast.
# Set LLM_PROVIDER=anthropic in your .env if you get Anthropic API access later —
# no other code changes needed, llm_service.py branches on this automatically.
LLM_PROVIDER = os.environ.get("LLM_PROVIDER", "groq").lower()

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "")
GROQ_API_KEY = os.environ.get("GROQ_API_KEY", "")

# Sensible default model per provider; override with JD_ANALYTICS_MODEL if you want
# a different one (e.g. "llama-3.1-8b-instant" on Groq for even faster/cheaper calls).
_DEFAULT_MODELS = {
    "groq": "llama-3.3-70b-versatile",
    "anthropic": "claude-sonnet-4-6",
}
LLM_MODEL = os.environ.get("JD_ANALYTICS_MODEL", _DEFAULT_MODELS.get(LLM_PROVIDER, _DEFAULT_MODELS["groq"]))

LLM_MAX_TOKENS = int(os.environ.get("JD_ANALYTICS_MAX_TOKENS", "4096"))
LLM_TEMPERATURE = float(os.environ.get("JD_ANALYTICS_TEMPERATURE", "0"))

# If the JD text is longer than this many characters, truncate before sending
# to the LLM to stay well within context limits (most JDs are 1-3 pages).
MAX_JD_TEXT_CHARS = 20000
