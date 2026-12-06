
import api from "../api/axiosConfig";

export const generateRecipeFromImage = async (image) => {
    const formData = new FormData();
    formData.append("image", image);

    const response = await api.post(
        "/api/ai/recipe-from-image",
        formData,
        {
            headers: {
                "Content-Type": undefined
            }
        }
    );

    return response.data;
};
