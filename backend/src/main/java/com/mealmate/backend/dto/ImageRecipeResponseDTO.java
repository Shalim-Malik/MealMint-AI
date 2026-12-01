package com.mealmate.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class ImageRecipeResponseDTO {
    private String title;
    private List<String> ingredients;
    private List<String> instructions;
    private String note;
}
