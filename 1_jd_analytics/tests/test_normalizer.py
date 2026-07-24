import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from utils.normalizer import dedupe_skills, normalize_category_code, normalize_skill_name


def test_normalize_skill_name_aliases():
    assert normalize_skill_name("Amazon Web Services") == "aws"
    assert normalize_skill_name("  JS ") == "javascript"
    assert normalize_skill_name("Kubernetes.") == "kubernetes"


def test_normalize_category_code_invalid_falls_back_to_other():
    assert normalize_category_code("NOT_A_CODE") == "OTHER"
    assert normalize_category_code("cloud") == "CLOUD"


def test_dedupe_skills_merges_and_keeps_highest_confidence():
    skills = [
        {"skill_name": "AWS", "normalized_name": "aws", "category_code": "CLOUD",
         "importance": "preferred", "evidence": "familiarity with AWS", "confidence": "low"},
        {"skill_name": "Amazon Web Services", "normalized_name": "aws", "category_code": "CLOUD",
         "importance": "required", "evidence": "must have AWS experience", "confidence": "high"},
    ]
    result = dedupe_skills(skills)
    assert len(result) == 1
    assert result[0]["confidence"] == "high"
    assert result[0]["importance"] == "required"
