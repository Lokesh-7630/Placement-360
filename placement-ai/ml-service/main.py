
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from skill_matcher import calculate_skill_match

app = FastAPI(
    title="AI Placement ML Service",
    description="Machine Learning service for placement preparation",
    version="1.0.0"
)


class SkillMatchRequest(BaseModel):
    student_skills: list[str]
    required_skills: list[str]


@app.get("/")
def home():
    return {
        "success": True,
        "message": "AI Placement ML Service is running!"
    }


@app.get("/health")
def health_check():
    return {
        "success": True,
        "service": "ML Service",
        "status": "healthy"
    }


@app.post("/ml/skill-match")
def skill_match(request: SkillMatchRequest):

    if not request.student_skills or not request.required_skills:
        raise HTTPException(
            status_code=400,
            detail="Both skill lists are required."
        )

    result = calculate_skill_match(
        request.student_skills,
        request.required_skills
    )

    return {
        "success": True,
        "result": result
    }
