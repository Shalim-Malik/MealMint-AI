
import api from "../api/axiosConfig";

// Get logged-in user's profile
export const getMyProfile = async () => {
    const response = await api.get("/api/users/me");
    return response.data;
};
export const getPreferencesByUserId = async (userId) => {
    const response = await api.get(`/api/preferences/${userId}`);
    return response.data;
};
// Update logged-in user's profile
export const updateMyProfile = async (profileData) => {
    const response = await api.put("/api/users/me", profileData);
    return response.data;
};
