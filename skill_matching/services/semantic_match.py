from typing import List, Dict
from utils.helpers import normalize_token

CATEGORY_HINTS = {
    "cod": "coding",
    "swe": "software engineering",
    "sql": "database",
    "cloud": "cloud computing",
    "ai": "artificial intelligence",
    "dsa": "algorithms",
}


def semantic_match(profile_skills: List[dict], jd_skills: List[dict]) -> List[Dict]:
    matches = []
    for profile_skill in profile_skills:
        profile_name = normalize_token(profile_skill.get("normalized_name") or profile_skill.get("skill_name", ""))
        profile_category = (profile_skill.get("category_code") or "").lower()
        for jd_skill in jd_skills:
            jd_name = normalize_token(jd_skill.get("normalized_name") or jd_skill.get("skill_name", ""))
            jd_category = (jd_skill.get("category_code") or "").lower()
            if profile_name == jd_name:
                continue
            hint_a = CATEGORY_HINTS.get(profile_category, profile_category)
            hint_b = CATEGORY_HINTS.get(jd_category, jd_category)
            if hint_a and hint_a == hint_b:
                matches.append({
                    "profile_skill": profile_skill,
                    "jd_skill": jd_skill,
                    "match_type": "semantic_category",
                    "score": 0.65,
                    "matched_skill": jd_name,
                })
    return matches
