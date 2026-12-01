package com.mealmate.backend.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mealmate.backend.dto.ImageRecipeResponseDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class ImageRecipeController {

    private final GeminiService geminiService;
    private final ObjectMapper objectMapper;

    @PostMapping(value = "/recipe-from-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ImageRecipeResponseDTO recipeFromImage(@RequestParam("image") MultipartFile image) throws IOException {
        if (image.isEmpty() || image.getContentType() == null || !image.getContentType().startsWith("image/")) {
            throw new IllegalArgumentException("Please upload an image file.");
        }

        JsonNode recipe = objectMapper.readTree(
                geminiService.generateRecipeFromImage(image.getBytes(), image.getContentType())
        );

        return new ImageRecipeResponseDTO(
                recipe.path("title").asText("Recipe from your photo"),
                objectMapper.convertValue(recipe.path("ingredients"), objectMapper.getTypeFactory().constructCollectionType(List.class, String.class)),
                objectMapper.convertValue(recipe.path("instructions"), objectMapper.getTypeFactory().constructCollectionType(List.class, String.class)),
                recipe.path("note").asText("")
        );
    }
}
