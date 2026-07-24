from utils.helpers import normalize_token


def normalize_skill(skill: dict) -> dict:
    normalized = skill.get("normalized_name") or skill.get("skill_name", "")
    return {
        **skill,
        "normalized_name": normalize_token(normalized),
        "skill_name": skill.get("skill_name", ""),
        "category_code": (skill.get("category_code") or "OTHER").upper(),
    }


def normalize_skill_list(skills: list[dict]) -> list[dict]:
    return [normalize_skill(skill) for skill in skills]
