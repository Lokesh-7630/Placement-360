
const API_URL = "http://localhost:5000/api/interviews";

// Get authentication token
const getToken = () => {
    return localStorage.getItem("token");
};

// Start a new interview
export const startInterview = async (interviewData) => {
    const response = await fetch(`${API_URL}/start`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(interviewData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to start interview.");
    }

    return data;
};

// Submit an answer
export const submitAnswer = async (interviewId, answer) => {
    const response = await fetch(`${API_URL}/answer`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({
            interviewId,
            answer
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to submit answer.");
    }

    return data;
};

// Get interview result
export const getInterviewResult = async (interviewId) => {
    const response = await fetch(`${API_URL}/${interviewId}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch interview result.");
    }

    return data;
};

export const analyzeInterview = async (interviewId) => {
    const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({
            interviewId
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to analyze interview.");
    }

    return data;
};


export const generateRoadmap = async (interviewId, durationDays = 7) => {
    const response = await fetch(`${API_URL}/roadmap`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify({
            interviewId,
            durationDays
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to generate learning roadmap.");
    }

    return data;
};

export const getInterviewHistory = async () => {
    const response = await fetch(`${API_URL}/history`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch interview history.");
    }

    return data;
};


