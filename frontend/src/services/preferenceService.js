import api from "../api/axiosConfig";

export const savePreferences = async (preferenceData) => {

    const response = await api.post(
        "/api/preferences",
        preferenceData
    );

    return response.data;
};