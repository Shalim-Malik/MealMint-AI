package com.mealmate.backend.service;

import com.mealmate.backend.dto.*;

import java.util.List;

public interface MealPlanService {

    MealPlanResponseDTO createMealPlan(MealPlanRequestDTO requestDTO);

    List<MealPlanResponseDTO> getAllMealPlans();

    MealPlanResponseDTO getMealPlanById(Long id);
    GenerateMealPlanResponseDTO getTodayMealPlan(String email);

    MealPlanResponseDTO updateMealPlan(Long id, MealPlanRequestDTO requestDTO);

    GenerateMealPlanResponseDTO generateMealPlan(String email);

    MealPlanResponseDTO getTodayMealPlan(Long userId);

    List<MealPlanResponseDTO> getWeeklyMealPlans(String email);

    GroceryListResponseDTO generateGroceryList(String email);

    NutritionSummaryResponseDTO getNutritionSummary(Long userId);

    void deleteMealPlan(Long id);
}