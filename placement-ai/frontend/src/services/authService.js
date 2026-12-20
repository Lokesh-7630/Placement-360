
import { apiRequest } from "./api";

export const changePassword = async (passwordData) => {
    return await apiRequest("/auth/change-password", {
        method: "PUT",
        body: JSON.stringify(passwordData)
    });
};
