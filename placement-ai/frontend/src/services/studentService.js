
import { apiRequest } from "./api";

export const updateStudentProfile = async (profileData) => {
    return apiRequest("/students/me/profile", {
        method: "PUT",
        body: JSON.stringify(profileData)
    });
};
