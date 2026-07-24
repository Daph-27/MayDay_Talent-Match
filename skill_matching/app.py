from fastapi import FastAPI
from pydantic import BaseModel
from typing import Dict, Any

from services.matcher import run_match

app = FastAPI(title="RADIX Talent Match")

class MatchRequest(BaseModel):
    profile: Dict[str, Any]
    jd: Dict[str, Any]

@app.get("/")
def root():
    return {"message": "RADIX Talent Match API is running"}

@app.post("/match")
def match_skills(request: MatchRequest):
    return run_match(request.profile, request.jd)
