from typing import List, Dict


def exact_match(profile_skills: List[dict], jd_skills: List[dict]) -> List[Dict]:
    matched = []
    jd_names = {
        str(skill.get("normalized_name") or skill.get("skill_name", "")).lower(): skill
        for skill in jd_skills
    }
    for skill in profile_skills:
        name = str(skill.get("normalized_name") or skill.get("skill_name", "")).lower()
        if name in jd_names:
            matched.append({
                "profile_skill": skill,
                "jd_skill": jd_names[name],
                "match_type": "exact",
                "score": 1.0,
                "matched_skill": name,
            })
    return matched
