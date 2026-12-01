package com.mealmate.backend.ai;

public interface GeminiService {

    String generateContent(String prompt);

    String generateRecipeFromImage(byte[] image, String mimeType);

}
