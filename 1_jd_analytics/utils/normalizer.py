"""
Normalization helpers: turn messy, human-written skill names into a
consistent canonical form so that Skill Matching (#5) can compare
normalized_name values across a JD and a resume with a simple string
match before falling back to fuzzier logic.
"""
import re

from utils.constants import SKILL_ALIASES, VALID_CATEGORY_CODES


def normalize_skill_name(raw_name: str) -> str:
    """Lowercase, strip punctuation/whitespace noise, and apply the alias table."""
    if not raw_name:
        return ""

    cleaned = raw_name.strip().lower()
    cleaned = re.sub(r"[\.\,\;\:]+$", "", cleaned)   # trailing punctuation
    cleaned = re.sub(r"\s+", " ", cleaned)            # collapse whitespace
    cleaned = cleaned.strip()

    return SKILL_ALIASES.get(cleaned, cleaned)


def normalize_category_code(raw_code: str) -> str:
    """Force any category code the LLM returns into one of our valid codes."""
    if not raw_code:
        return "OTHER"

    code = raw_code.strip().upper()
    return code if code in VALID_CATEGORY_CODES else "OTHER"


def dedupe_skills(skills: list) -> list:
    """
    Collapse duplicate skills (same normalized_name) into one entry,
    keeping the highest-confidence evidence and combining evidence text
    when it differs.
    """
    confidence_rank = {"high": 3, "medium": 2, "low": 1}
    merged = {}

    for skill in skills:
        key = skill.get("normalized_name") or normalize_skill_name(skill.get("skill_name", ""))
        if key not in merged:
            merged[key] = dict(skill)
            continue

        existing = merged[key]
        new_conf = confidence_rank.get(skill.get("confidence", "low"), 1)
        old_conf = confidence_rank.get(existing.get("confidence", "low"), 1)

        if new_conf > old_conf:
            existing["confidence"] = skill.get("confidence", existing.get("confidence"))
            existing["evidence"] = skill.get("evidence", existing.get("evidence"))
        elif skill.get("evidence") and skill.get("evidence") not in existing.get("evidence", ""):
            existing["evidence"] = f'{existing.get("evidence", "")} | {skill.get("evidence", "")}'.strip(" |")

        # required beats preferred if both appear for the same skill
        if skill.get("importance") == "required":
            existing["importance"] = "required"

    return list(merged.values())
