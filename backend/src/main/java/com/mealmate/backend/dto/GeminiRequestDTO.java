package com.mealmate.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GeminiRequestDTO {

    @NotBlank(message = "Prompt is required")
    @Size(max = 4000, message = "Prompt must not exceed 4000 characters")
    private String prompt;

}
