from typing import List, Dict


def recommend_missing_skills(profile_skills: List[dict], jd_skills: List[dict]) -> List[Dict]:
    profile_names = {str(skill.get("normalized_name") or skill.get("skill_name", "")).lower() for skill in profile_skills}
    missing = []
    for skill in jd_skills:
        name = str(skill.get("normalized_name") or skill.get("skill_name", "")).lower()
        if name not in profile_names:
            missing.append({
                "skill": skill,
                "reason": "Skill missing from profile"
            })
    return missing
