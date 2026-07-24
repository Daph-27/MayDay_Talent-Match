"""
Shared constants for the JD Analytics module.
Keep this file as the single source of truth for category codes so that
Resume Parsing (#2), Profile Builder (#3), Talent Check (#4), and
Skill Matching (#5) can all import the same values if they want to.
"""

# The 12 RADIX skill categories + OTHER, per the shared data contract.
RADIX_CATEGORIES = {
    "COD": "Coding",
    "DSA": "Data Structures & Algorithms",
    "OOD": "Object-Oriented Design",
    "APTI": "Aptitude",
    "COMM": "Communication",
    "AI": "Artificial Intelligence",
    "CLOUD": "Cloud Computing",
    "SQL": "SQL & Databases",
    "SWE": "Software Engineering",
    "SYSD": "System Design",
    "NETW": "Networking",
    "OS": "Operating Systems",
    "OTHER": "Other / Uncategorized Technologies",
}

VALID_CATEGORY_CODES = set(RADIX_CATEGORIES.keys())

VALID_CONFIDENCE_LEVELS = {"high", "medium", "low"}

VALID_IMPORTANCE_LEVELS = {"required", "preferred"}

# Section headers the section_extractor looks for. The JD text is scanned
# case-insensitively for these; matches move that section's text to the
# front of what gets sent to the LLM, since skill signal concentrates there.
HIGH_SIGNAL_SECTION_HEADERS = [
    "key responsibilities",
    "responsibilities",
    "what we're looking for",
    "what we are looking for",
    "requirements",
    "required qualifications",
    "preferred qualifications",
    "qualifications",
    "must have",
    "nice to have",
    "skills required",
    "technical skills",
    "who you are",
    "about you",
]

# A small alias table used by the normalizer to collapse common variants
# down to one canonical string before matching/deduping. Extend as you
# encounter more real-world JD phrasing.
SKILL_ALIASES = {
    "amazon web services": "aws",
    "aws": "aws",
    "microsoft azure": "azure",
    "azure": "azure",
    "google cloud platform": "gcp",
    "google cloud": "gcp",
    "gcp": "gcp",
    "js": "javascript",
    "javascript": "javascript",
    "ts": "typescript",
    "typescript": "typescript",
    "postgres": "postgresql",
    "postgresql": "postgresql",
    "k8s": "kubernetes",
    "kubernetes": "kubernetes",
    "ml": "machine learning",
    "machine learning": "machine learning",
    "nlp": "natural language processing",
    "oop": "object-oriented programming",
    "object oriented programming": "object-oriented programming",
    "ci/cd": "ci-cd",
    "ci cd": "ci-cd",
    "rest api": "rest apis",
    "restful api": "rest apis",
    "restful apis": "rest apis",
    "sql": "sql",
    "data structures and algorithms": "data structures & algorithms",
    "data structures & algorithms": "data structures & algorithms",
    "dsa": "data structures & algorithms",
}

SCHEMA_VERSION = "1.0"

SUPPORTED_EXTENSIONS = {".pdf", ".docx"}
