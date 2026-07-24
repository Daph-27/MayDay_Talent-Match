from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class SkillInput(BaseModel):
    skill_name: str
    normalized_name: Optional[str] = None
    category_code: Optional[str] = None
    importance: Optional[str] = None
    evidence: Optional[str] = None
    confidence: Optional[str] = None

class Summary(BaseModel):
    total_skills: int
    required_skills: int
    preferred_skills: int

class JDContract(BaseModel):
    schema_version: str = "1.0"
    source_type: str = "jd"
    source_file: Optional[str] = None
    company: Optional[str] = None
    role: Optional[str] = None
    location: Optional[str] = None
    experience_required: Optional[str] = None
    employment_type: Optional[str] = None
    skills: List[SkillInput] = Field(default_factory=list)
    summary: Summary

class ProfileContract(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    education: Optional[str] = None
    skills: List[SkillInput] = Field(default_factory=list)
    soft_skills: List[str] = Field(default_factory=list)
    languages_spoken: List[str] = Field(default_factory=list)
    projects: List[Dict[str, Any]] = Field(default_factory=list)
    preferred_roles: List[str] = Field(default_factory=list)
