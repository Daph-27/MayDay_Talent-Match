"""
Take the LLM's raw extraction and turn it into a fully-conformant,
shared-contract-compliant output: normalize skill names/categories,
dedupe, compute summary stats, stamp schema_version + source_file.
"""
from utils.constants import SCHEMA_VERSION
from utils.normalizer import dedupe_skills, normalize_category_code, normalize_skill_name


def post_process(raw_extraction: dict, source_file: str) -> dict:
    skills = raw_extraction.get("skills", [])

    normalized_skills = []
    for skill in skills:
        skill_name = skill.get("skill_name", "").strip()
        if not skill_name:
            continue

        normalized_skills.append({
            "skill_name": skill_name,
            "normalized_name": skill.get("normalized_name") or normalize_skill_name(skill_name),
            "category_code": normalize_category_code(skill.get("category_code", "OTHER")),
            "importance": skill.get("importance", "required") if skill.get("importance") in ("required", "preferred") else "required",
            "evidence": skill.get("evidence", "").strip(),
            "confidence": skill.get("confidence", "medium") if skill.get("confidence") in ("high", "medium", "low") else "medium",
        })

    deduped = dedupe_skills(normalized_skills)

    required_count = sum(1 for s in deduped if s["importance"] == "required")
    preferred_count = sum(1 for s in deduped if s["importance"] == "preferred")

    return {
        "schema_version": SCHEMA_VERSION,
        "source_type": "jd",
        "source_file": source_file,
        "company": raw_extraction.get("company"),
        "role": raw_extraction.get("role"),
        "location": raw_extraction.get("location"),
        "experience_required": raw_extraction.get("experience_required"),
        "employment_type": raw_extraction.get("employment_type"),
        "skills": deduped,
        "summary": {
            "total_skills": len(deduped),
            "required_skills": required_count,
            "preferred_skills": preferred_count,
        },
    }
