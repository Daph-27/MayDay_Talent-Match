import json
import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from services.matcher import run_match


class MatcherTests(unittest.TestCase):
    def test_matcher_returns_summary_and_ranked_results(self):
        profile = {
            "name": "Alex",
            "skills": [
                {"skill_name": "Py", "normalized_name": "py", "category_code": "COD"},
                {"skill_name": "SQL", "normalized_name": "sql", "category_code": "SQL"},
            ],
        }
        jd = {
            "role": "Backend Engineer",
            "skills": [
                {"skill_name": "Python", "normalized_name": "python", "category_code": "COD", "importance": "required"},
                {"skill_name": "PostgreSQL", "normalized_name": "postgresql", "category_code": "SQL", "importance": "preferred"},
            ],
            "summary": {"total_skills": 2, "required_skills": 1, "preferred_skills": 1},
        }

        result = run_match(profile, jd)

        self.assertIn("summary", result)
        self.assertEqual(result["summary"]["matched_required_skills"], 1)
        self.assertGreaterEqual(result["scoring"]["score"], 0.5)
        self.assertTrue(any(item["match_type"] in {"exact", "alias", "embedding"} for item in result["matches"]))

    def test_matcher_produces_reasoning_for_semantic_matches(self):
        profile = {
            "name": "Alex",
            "skills": [
                {"skill_name": "REST API Development", "normalized_name": "rest api development", "category_code": "SWE"},
                {"skill_name": "Java Backend", "normalized_name": "java backend", "category_code": "COD"},
            ],
        }
        jd = {
            "role": "Backend Engineer",
            "skills": [
                {"skill_name": "Spring Boot", "normalized_name": "spring boot", "category_code": "SWE", "importance": "required"},
            ],
            "summary": {"total_skills": 1, "required_skills": 1, "preferred_skills": 0},
        }

        result = run_match(profile, jd)

        self.assertIn("reasoning", result)
        self.assertTrue(result["reasoning"])


if __name__ == "__main__":
    unittest.main()
