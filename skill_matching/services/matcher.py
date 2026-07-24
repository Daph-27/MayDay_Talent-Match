import json
from pathlib import Path
from typing import Dict, Any

from services.preprocess import normalize_skill_list
from services.exact_match import exact_match
from services.fuzzy_match import fuzzy_match
from services.semantic_match import semantic_match
from services.scoring import score_matches
from services.recommendations import recommend_missing_skills
from services.embedding_match import embedding_match
from services.llm_match import llm_semantic_match


def run_match(profile: Dict[str, Any], jd: Dict[str, Any]) -> Dict[str, Any]:
    profile_skills = normalize_skill_list(profile.get("skills", []))
    jd_skills = normalize_skill_list(jd.get("skills", []))

    exact = exact_match(profile_skills, jd_skills)
    fuzzy = fuzzy_match(profile_skills, jd_skills)
    semantic = semantic_match(profile_skills, jd_skills)
    embedding = embedding_match(profile_skills, jd_skills)
    llm_matches = llm_semantic_match(profile_skills, jd_skills)

    all_matches = exact + fuzzy + semantic + embedding
    reasoning_items = []
    if llm_matches:
        for item in llm_matches:
            reasoning_items.append({
                "source": "llm",
                "skill": item.get("skill", ""),
                "reason": item.get("reason", ""),
                "confidence": item.get("confidence", 0.0),
            })

    if not reasoning_items:
        for match in all_matches:
            if match.get("match_type") in {"embedding", "semantic_category"}:
                profile_name = str(match.get("profile_skill", {}).get("skill_name", ""))
                jd_name = str(match.get("jd_skill", {}).get("skill_name", ""))
                reasoning_items.append({
                    "source": "fallback",
                    "skill": jd_name,
                    "reason": f"{profile_name} is a strong semantic proxy for {jd_name} because the underlying capability is related even if the exact terms differ.",
                    "confidence": round(float(match.get("score", 0.0)), 2),
                })

    for item in llm_matches:
        all_matches.append({
            "profile_skill": {"skill_name": item.get("skill", "")},
            "jd_skill": {"skill_name": item.get("skill", "")},
            "match_type": "llm_semantic",
            "score": item.get("confidence", 0.0),
            "reason": item.get("reason", ""),
        })
    all_matches.sort(key=lambda item: item.get("score", 0), reverse=True)

    scoring = score_matches(all_matches, jd_skills)
    recommendations = recommend_missing_skills(profile_skills, jd_skills)

    matched_required = [
        m for m in all_matches
        if m.get("jd_skill", {}).get("importance") == "required"
        and m.get("match_type") in {"exact", "alias"}
    ]
    required_count = len(matched_required)
    total_required = len([s for s in jd_skills if s.get("importance") == "required"])

    return {
        "profile_name": profile.get("name"),
        "jd_role": jd.get("role"),
        "summary": {
            "matched_required_skills": required_count,
            "total_required_skills": total_required,
            "matched_optional_skills": len(all_matches) - required_count,
            "missing_skills": len(recommendations),
        },
        "matches": all_matches,
        "scoring": scoring,
        "recommendations": [
            {
                **item,
                "explanation": f"{item.get('reason', 'Skill gap identified')} This is recommended because the candidate profile does not yet demonstrate the same capability strongly enough for the target role."
            }
            for item in recommendations
        ],
        "reasoning": reasoning_items,
        "matched_skills": [m["jd_skill"]["skill_name"] for m in all_matches],
    }


def save_result(result: Dict[str, Any], output_path: str | None = None) -> None:
    if output_path is None:
        output_path = Path(__file__).resolve().parent.parent / "output" / "result.json"
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
