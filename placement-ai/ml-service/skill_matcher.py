
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def calculate_skill_match(student_skills, required_skills):

    # Convert skill lists into text
    student_text = " ".join(student_skills)
    required_text = " ".join(required_skills)

    # Convert text into numerical vectors
    vectorizer = TfidfVectorizer()

    tfidf_matrix = vectorizer.fit_transform([
        student_text,
        required_text
    ])

    # Calculate cosine similarity
    similarity = cosine_similarity(
        tfidf_matrix[0:1],
        tfidf_matrix[1:2]
    )[0][0]

    # Identify matching and missing skills
    student_set = {skill.lower() for skill in student_skills}
    required_set = {skill.lower() for skill in required_skills}
    matching_skills = sorted(student_set & required_set)
    missing_skills = sorted(required_set - student_set)

    return {
        "similarity_score": round(float(similarity) * 100, 2),
        "matching_skills": matching_skills,
        "missing_skills": missing_skills
    }
