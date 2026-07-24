import re
from typing import List


def normalize_token(text: str) -> str:
    if not text:
        return ""
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def flatten_skill_names(skills: List[dict]) -> List[str]:
    return [s.get("normalized_name") or s.get("skill_name", "") for s in skills if s]
