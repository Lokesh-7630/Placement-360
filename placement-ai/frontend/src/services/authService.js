
const API_URL = "http://localhost:5000/api/auth";

export const changePassword = async (passwordData) => {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/change-password`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(passwordData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to change password.");
    }

    return data;
};
