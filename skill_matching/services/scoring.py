from typing import List, Dict


def score_matches(matches: List[Dict], jd_skills: List[Dict]) -> Dict:
    exact = sum(1 for m in matches if m.get("match_type") == "exact")
    alias = sum(1 for m in matches if m.get("match_type") == "alias")
    semantic = sum(1 for m in matches if m.get("match_type") == "semantic_category")

    total_jd_skills = len(jd_skills)
    weighted = exact + alias * 0.85 + semantic * 0.65
    score = round(weighted / max(total_jd_skills, 1), 3)

    return {
        "score": score,
        "exact_matches": exact,
        "alias_matches": alias,
        "semantic_matches": semantic,
        "total_jd_skills": total_jd_skills,
        "weighted_matches": round(weighted, 2),
    }
