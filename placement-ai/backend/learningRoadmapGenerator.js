import { retryRequest } from "./config/retry.js";
import { Type } from "@google/genai";
import { ai, GEMINI_MODEL } from "./config/gemini.js";

// Define the expected roadmap response
const RoadmapSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING
        },
        totalDays: {
            type: Type.NUMBER
        },
        learningPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: {
                        type: Type.NUMBER
                    },
                    topic: {
                        type: Type.STRING
                    },
                    objective: {
                        type: Type.STRING
                    },
                    activities: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    },
                    practiceTask: {
                        type: Type.STRING
                    }
                },
                required: [
                    "day",
                    "topic",
                    "objective",
                    "activities",
                    "practiceTask"
                ]
            }
        },
        finalAdvice: {
            type: Type.STRING
        }
    },
    required: [
        "summary",
        "totalDays",
        "learningPlan",
        "finalAdvice"
    ]
};

export async function generateLearningRoadmap({
    role,
    skills,
    skillAnalysis,
    durationDays = 7
}) {

    const prompt = `
        You are an experienced technical career mentor.

        Create a personalized learning roadmap for a student.

        JOB ROLE:
        ${role}

        TARGET SKILLS:
        ${skills.join(", ")}

        SKILL GAP ANALYSIS:
        ${JSON.stringify(skillAnalysis)}

        AVAILABLE LEARNING DURATION:
        ${durationDays} days.

        REQUIREMENTS:

        1. Focus more on the student's weak areas.
        2. Do not ignore the student's strong areas completely.
        3. Arrange topics in a logical learning order.
        4. Give practical activities for every day.
        5. Include at least one coding or practice task per day.
        6. Keep the plan realistic for a student.
        7. Generate exactly ${durationDays} daily entries.
        8. Do not recommend unrelated topics.

        Return a practical and personalized learning roadmap.
    `;

    const response = await retryRequest(() =>
        ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: RoadmapSchema
            }
        })
    );

    return JSON.parse(response.text);
}
