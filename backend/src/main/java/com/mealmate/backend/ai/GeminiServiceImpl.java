
package com.mealmate.backend.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.util.Base64;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class GeminiServiceImpl implements GeminiService {

    private static final Logger log =
            LoggerFactory.getLogger(GeminiServiceImpl.class);

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.model:gemini-3.8-flash}")
    private String model;

    private final RestTemplate restTemplate;

    // Centralized Gemini API call with error logging
    private ResponseEntity<String> callGemini(
            String url,
            HttpEntity<?> entity
    ) {
        try {
            return restTemplate.postForEntity(
                    url,
                    entity,
                    String.class
            );

        } catch (HttpStatusCodeException e) {

            log.error(
                    "Gemini API Error | Status: {} | Response: {}",
                    e.getStatusCode(),
                    e.getResponseBodyAsString()
            );

            throw new RuntimeException(
                    "Gemini API request failed",
                    e
            );

        } catch (ResourceAccessException e) {

            log.error("Gemini API connection failed", e);

            throw new RuntimeException(
                    "Unable to connect to Gemini API",
                    e
            );
        }
    }

    @Override
    public String generateContent(String prompt) {

        String url =
                "https://generativelanguage.googleapis.com/v1/models/"
                        + model + ":generateContent?key=" + apiKey;

        Map<String, Object> requestBody = Map.of(
                "contents",
                new Object[]{
                        Map.of(
                                "parts",
                                new Object[]{
                                        Map.of("text", prompt)
                                }
                        )
                }
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity =
                new HttpEntity<>(requestBody, headers);

        ResponseEntity<String> response =
                callGemini(url, entity);

        try {
            ObjectMapper objectMapper = new ObjectMapper();

            JsonNode root =
                    objectMapper.readTree(response.getBody());

            JsonNode candidates = root.path("candidates");

            if (!candidates.isArray() || candidates.isEmpty()) {
                throw new RuntimeException(
                        "The AI service returned no meal suggestions. Please try again."
                );
            }

            return candidates.get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to parse Gemini response",
                    e
            );
        }
    }

    @Override
    public String generateRecipeFromImage(
            byte[] image,
            String mimeType
    ) {

        String prompt =
                "Analyze this food photo and suggest a practical recipe. "
                        + "Return only valid JSON with this exact shape: "
                        + "{\"title\": string, \"ingredients\": [string], "
                        + "\"instructions\": [string], \"note\": string}. "
                        + "Be clear that the result is an estimate from the photo; "
                        + "do not invent certainty about allergens or exact nutrition.";

        Map<String, Object> requestBody = Map.of(
                "contents",
                new Object[]{
                        Map.of(
                                "parts",
                                new Object[]{
                                        Map.of("text", prompt),
                                        Map.of(
                                                "inline_data",
                                                Map.of(
                                                        "mime_type", mimeType,
                                                        "data",
                                                        Base64.getEncoder()
                                                                .encodeToString(image)
                                                )
                                        )
                                }
                        )
                },
                "generationConfig",
                Map.of("responseMimeType", "application/json")
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        String url =
                "https://generativelanguage.googleapis.com/v1/models/"
                        + model + ":generateContent?key=" + apiKey;

        ResponseEntity<String> response = callGemini(
                url,
                new HttpEntity<>(requestBody, headers)
        );

        try {
            JsonNode root =
                    new ObjectMapper().readTree(response.getBody());

            JsonNode candidates = root.path("candidates");

            if (!candidates.isArray() || candidates.isEmpty()) {
                throw new RuntimeException(
                        "The AI service returned no recipe suggestion. Please try again."
                );
            }

            return candidates.get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to parse image recipe response",
                    e
            );
        }
    }
}

