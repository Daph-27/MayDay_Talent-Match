"""Small general-purpose helpers used across the pipeline."""
import json
import os
from pathlib import Path

from utils.constants import SUPPORTED_EXTENSIONS


def get_file_extension(file_path: str) -> str:
    return Path(file_path).suffix.lower()


def is_supported_file(file_path: str) -> bool:
    return get_file_extension(file_path) in SUPPORTED_EXTENSIONS


def ensure_dir(path: str) -> None:
    Path(path).mkdir(parents=True, exist_ok=True)


def save_json(data: dict, output_path: str) -> None:
    ensure_dir(os.path.dirname(output_path) or ".")
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def load_json(input_path: str) -> dict:
    with open(input_path, "r", encoding="utf-8") as f:
        return json.load(f)


def extract_json_block(text: str) -> str:
    """
    LLMs sometimes wrap JSON in markdown fences or add a little preamble.
    Pull out just the JSON object so json.loads doesn't choke on it.
    """
    text = text.strip()
    if text.startswith("```"):
        text = text.strip("`")
        if text.lower().startswith("json"):
            text = text[4:]
        text = text.strip()

    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1 or end < start:
        raise ValueError("No JSON object found in LLM response.")

    return text[start:end + 1]
