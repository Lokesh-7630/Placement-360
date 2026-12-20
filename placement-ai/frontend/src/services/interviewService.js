
import { apiRequest } from "./api";

// Start a new interview
export const startInterview = async (interviewData) => {
    return await apiRequest("/interviews/start", {
        method: "POST",
        body: JSON.stringify(interviewData)
    });
};

// Submit an answer
export const submitAnswer = async (interviewId, answer) => {
    return await apiRequest("/interviews/answer", {
        method: "POST",
        body: JSON.stringify({
            interviewId,
            answer
        })
    });
};

// Get interview result
export const getInterviewResult = async (interviewId) => {
    return await apiRequest(`/interviews/${interviewId}`, {
        method: "GET"
    });
};

// Analyze interview
export const analyzeInterview = async (interviewId) => {
    return await apiRequest("/interviews/analyze", {
        method: "POST",
        body: JSON.stringify({
            interviewId
        })
    });
};

// Generate learning roadmap
export const generateRoadmap = async (interviewId, durationDays = 7) => {
    return await apiRequest("/interviews/roadmap", {
        method: "POST",
        body: JSON.stringify({
            interviewId,
            durationDays
        })
    });
};

// Get interview history
export const getInterviewHistory = async () => {
    return await apiRequest("/interviews/history", {
        method: "GET"
    });
};
