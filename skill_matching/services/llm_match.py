import os
import json
from pathlib import Path
from typing import List, Dict, Any

try:
    import google.generativeai as genai
except Exception:  # pragma: no cover
    genai = None


def load_env_file() -> None:
    candidates = [
        Path(__file__).resolve().parent.parent / ".env",
        Path(__file__).resolve().parent.parent / ".env.example",
        Path.cwd() / ".env",
        Path.cwd() / ".env.example",
    ]
    for candidate in candidates:
        if not candidate.exists():
            continue
        for line in candidate.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def get_api_key() -> str | None:
    load_env_file()
    return os.getenv("GEMINI_API_KEY")


def configure_gemini() -> None:
    if genai is None:
        raise RuntimeError("google-generativeai is not installed")
    api_key = get_api_key()
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not set")
    genai.configure(api_key=api_key)


def llm_semantic_match(profile_skills: List[Dict[str, Any]], jd_skills: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    api_key = get_api_key()
    if genai is None or not api_key:
        return []

    try:
        configure_gemini()
        model = genai.GenerativeModel("gemini-2.5-flash")
    except Exception:
        return []

    profile_text = ", ".join(
        f"{skill.get('skill_name')} ({skill.get('category_code', 'OTHER')})"
        for skill in profile_skills
    )
    jd_text = ", ".join(
        f"{skill.get('skill_name')} ({skill.get('category_code', 'OTHER')}, {skill.get('importance', 'unknown')})"
        for skill in jd_skills
    )

    prompt = f"""
You are matching a candidate profile to a job description.
Return valid JSON only using this schema:
{{"matches":[{{"skill":"Spring Boot","reason":"short explanation","confidence":0.0}}]}}

Candidate skills: {profile_text}
JD skills: {jd_text}

Find candidate skills that are semantically related to the JD skills even when exact words are different. Examples: REST API -> Spring Boot, Java Backend -> Spring Boot, Hibernate -> Spring Boot, SQL -> Database. Give a short reason and a confidence between 0.0 and 1.0.
Do not include markdown fences or extra commentary.
"""

    try:
        response = model.generate_content(prompt)
        text = getattr(response, "text", "") or ""
        text = text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()
        parsed = json.loads(text)
        matches = parsed.get("matches", [])
        return [m for m in matches if isinstance(m, dict)]
    except Exception:
        return []
