import api from "../api/axiosConfig";

export const generateMealPlan = async () => {
    const response = await api.post("/api/meal-plans/generate");
    return response.data;
};
export const getTodayMealPlan = async () => {
    const response = await api.get("/api/meal-plans/today");
    return response.data;
};