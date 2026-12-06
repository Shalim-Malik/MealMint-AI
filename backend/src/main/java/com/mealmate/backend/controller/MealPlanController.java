package com.mealmate.backend.controller;

import com.mealmate.backend.dto.*;
import com.mealmate.backend.service.MealPlanService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/meal-plans")
@RequiredArgsConstructor
public class MealPlanController {

    private final MealPlanService mealPlanService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<MealPlanResponseDTO> createMealPlan(
            @RequestBody MealPlanRequestDTO requestDTO) {

        return new ResponseEntity<>(
                mealPlanService.createMealPlan(requestDTO),
                HttpStatus.CREATED
        );
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<MealPlanResponseDTO>> getAllMealPlans() {

        return ResponseEntity.ok(
                mealPlanService.getAllMealPlans()
        );
    }
    @GetMapping("/today/{userId}")
    @PreAuthorize("@resourceAccess.isCurrentUser(#p0, authentication)")
    public ResponseEntity<MealPlanResponseDTO> getTodayMealPlan(
            @PathVariable Long userId) {

        return ResponseEntity.ok(mealPlanService.getTodayMealPlan(userId));
    }
    @GetMapping("/today")
    public ResponseEntity<GenerateMealPlanResponseDTO> getTodayMealPlan(
            Authentication authentication) {

        return ResponseEntity.ok(
                mealPlanService.getTodayMealPlan(authentication.getName())
        );
    }
    @GetMapping("/weekly")
    public ResponseEntity<List<MealPlanResponseDTO>> getWeeklyMealPlans(
            Authentication authentication) {

        return ResponseEntity.ok(
                mealPlanService.getWeeklyMealPlans(authentication.getName())
        );
    }


    @GetMapping("/{id}")
    @PreAuthorize("@resourceAccess.ownsMealPlan(#p0, authentication)")
    public ResponseEntity<MealPlanResponseDTO> getMealPlanById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                mealPlanService.getMealPlanById(id)
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("@resourceAccess.canUpdateMealPlan(#p0, #p1.userId, authentication)")
    public ResponseEntity<MealPlanResponseDTO> updateMealPlan(
            @PathVariable Long id,
            @RequestBody MealPlanRequestDTO requestDTO) {

        return ResponseEntity.ok(
                mealPlanService.updateMealPlan(id, requestDTO)
        );
    }
    @PostMapping("/generate")
    public ResponseEntity<GenerateMealPlanResponseDTO> generateMealPlan(
            Authentication authentication) {

        return ResponseEntity.ok(
                mealPlanService.generateMealPlan(authentication.getName())
        );
    }
    @GetMapping("/grocery-list")
    public ResponseEntity<GroceryListResponseDTO> generateGroceryList(
            Authentication authentication) {

        return ResponseEntity.ok(
                mealPlanService.generateGroceryList(authentication.getName())
        );
    }
    @GetMapping("/nutrition-summary/{userId}")
    @PreAuthorize("@resourceAccess.isCurrentUser(#p0, authentication)")
    public ResponseEntity<NutritionSummaryResponseDTO> getNutritionSummary(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                mealPlanService.getNutritionSummary(userId)
        );
    }
    @DeleteMapping("/{id}")
    @PreAuthorize("@resourceAccess.ownsMealPlan(#p0, authentication)")
    public ResponseEntity<String> deleteMealPlan(
            @PathVariable Long id) {

        mealPlanService.deleteMealPlan(id);

        return ResponseEntity.ok("Meal Plan deleted successfully.");
    }
}
