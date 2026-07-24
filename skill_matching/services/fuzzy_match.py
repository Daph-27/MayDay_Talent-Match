from typing import List, Dict
from utils.helpers import normalize_token
from utils.alias_loader import load_aliases


def fuzzy_match(profile_skills: List[dict], jd_skills: List[dict]) -> List[Dict]:
    aliases = load_aliases()
    matched = []
    seen = set()

    for profile_skill in profile_skills:
        profile_name = normalize_token(profile_skill.get("normalized_name") or profile_skill.get("skill_name", ""))
        for jd_skill in jd_skills:
            jd_name = normalize_token(jd_skill.get("normalized_name") or jd_skill.get("skill_name", ""))
            if profile_name == jd_name:
                continue

            alias_list = aliases.get(profile_name, []) + aliases.get(jd_name, [])
            is_alias_match = profile_name in alias_list or jd_name in alias_list
            if is_alias_match:
                key = (profile_name, jd_name)
                if key in seen:
                    continue
                seen.add(key)
                matched.append({
                    "profile_skill": profile_skill,
                    "jd_skill": jd_skill,
                    "match_type": "alias",
                    "score": 0.85,
                    "matched_skill": jd_name,
                })
    return matched
