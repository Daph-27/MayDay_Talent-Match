"""
Pydantic models mirroring the shared data contract in the hackathon brief,
extended with the extra fields from the JD Analytics <-> Resume Parsing
contract (schema_version, location, experience_required, employment_type,
summary). Resume Parsing (#2) can reuse these models directly by setting
source_type="resume".
"""
from typing import List, Literal, Optional

from pydantic import BaseModel, Field


class Skill(BaseModel):
    skill_name: str
    normalized_name: str
    category_code: Literal[
        "COD", "DSA", "OOD", "APTI", "COMM", "AI",
        "CLOUD", "SQL", "SWE", "SYSD", "NETW", "OS", "OTHER",
    ]
    importance: Literal["required", "preferred", "demonstrated", "unknown"] = "required"
    evidence: str = ""
    confidence: Literal["high", "medium", "low"] = "medium"


class SkillSummary(BaseModel):
    total_skills: int = 0
    required_skills: int = 0
    preferred_skills: int = 0


class ExtractedSkillList(BaseModel):
    """
    extra='allow' is deliberate: Resume Parsing (#2) needs to carry fields
    this model doesn't declare (education, projects, experience, etc. per
    the brief). Without this, pydantic silently drops anything it doesn't
    recognize -- which would quietly lose data on the JD<->Resume handoff.
    """
    model_config = {"extra": "allow"}

    schema_version: str = "1.0"
    source_type: Literal["jd", "resume"] = "jd"
    source_file: str
    company: Optional[str] = None
    role: Optional[str] = None
    location: Optional[str] = None
    experience_required: Optional[str] = None
    employment_type: Optional[str] = None
    skills: List[Skill] = Field(default_factory=list)
    summary: SkillSummary = Field(default_factory=SkillSummary)

    # Resume-specific fields (optional; unused/blank for JD Analytics output).
    # Kept explicit rather than relying only on extra="allow" so Resume
    # Parsing gets type hints/defaults for free instead of raw dicts.
    education: Optional[str] = None
    projects: Optional[List[str]] = None
    experience: Optional[List[str]] = None
