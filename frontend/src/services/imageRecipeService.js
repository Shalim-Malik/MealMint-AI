import api from "../api/axiosConfig";

export async function generateRecipeFromImage(image) {
    const formData = new FormData();
    formData.append("image", image);
    const response = await api.post("/api/ai/recipe-from-image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
}
