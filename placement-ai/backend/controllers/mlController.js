
const ML_SERVICE_URL =
    process.env.ML_SERVICE_URL || "http://127.0.0.1:8000";

export const matchSkills = async (req, res) => {
    try {
        const { student_skills, required_skills } = req.body;

        if (
            !Array.isArray(student_skills) ||
            !Array.isArray(required_skills) ||
            student_skills.length === 0 ||
            required_skills.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Both skill lists are required."
            });
        }

        // Send data from Express to Python
        const response = await fetch(
            `${ML_SERVICE_URL}/ml/skill-match`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    student_skills,
                    required_skills
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        // Return Python's result to the client
        return res.status(200).json(data);

    } catch (error) {
        console.error("ML Service Error:", error.message);

        return res.status(503).json({
            success: false,
            message: "Python ML service is unavailable."
        });
    }
};
