
from skill_matcher import calculate_skill_match

student_skills = [
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "React"
]

required_skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB"
]

result = calculate_skill_match(
    student_skills,
    required_skills
)

print(result)
