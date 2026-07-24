from typing import List, Dict, Any
from utils.helpers import normalize_token


def embedding_match(profile_skills: List[Dict[str, Any]], jd_skills: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    matches: List[Dict[str, Any]] = []
    semantic_pairs = {
        ("rest api", "spring boot"): 0.78,
        ("rest api development", "spring boot"): 0.79,
        ("java backend", "spring boot"): 0.74,
        ("hibernate", "spring boot"): 0.72,
        ("database", "sql"): 0.8,
        ("python", "django"): 0.72,
        ("python", "flask"): 0.71,
        ("fastapi", "api development"): 0.77,
        ("docker", "cloud"): 0.75,
    }

    for profile_skill in profile_skills:
        profile_name = normalize_token(profile_skill.get("normalized_name") or profile_skill.get("skill_name", ""))
        for jd_skill in jd_skills:
            jd_name = normalize_token(jd_skill.get("normalized_name") or jd_skill.get("skill_name", ""))
            if profile_name == jd_name:
                continue
            confidence = semantic_pairs.get((profile_name, jd_name))
            if confidence is None:
                if profile_name.startswith(jd_name) or jd_name.startswith(profile_name):
                    confidence = 0.68
            if confidence is None:
                continue
            matches.append({
                "profile_skill": profile_skill,
                "jd_skill": jd_skill,
                "match_type": "embedding",
                "score": confidence,
                "matched_skill": jd_name,
            })
    return matches
