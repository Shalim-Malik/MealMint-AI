package com.mealmate.backend.service.impl;

import com.mealmate.backend.dto.*;
import com.mealmate.backend.entity.Meal;
import com.mealmate.backend.entity.MealPlan;
import com.mealmate.backend.entity.User;
import com.mealmate.backend.entity.UserPreference;
import com.mealmate.backend.exception.ResourceNotFoundException;
import com.mealmate.backend.repository.MealPlanRepository;
import com.mealmate.backend.repository.MealRepository;
import com.mealmate.backend.repository.UserRepository;
import com.mealmate.backend.service.MealPlanService;
import lombok.RequiredArgsConstructor;
import java.time.LocalDate;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import com.mealmate.backend.repository.UserPreferenceRepository;
import com.mealmate.backend.ai.GeminiService;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MealPlanServiceImpl implements MealPlanService {

    private final MealPlanRepository mealPlanRepository;
    private final UserRepository userRepository;
    private final MealRepository mealRepository;
    private final UserPreferenceRepository userPreferenceRepository;
    private final GeminiService geminiService;
    private Meal saveMeal(AiMealDTO dto, User user) {

        Optional<Meal> existingMeal =
                mealRepository.findByMealNameIgnoreCase(dto.getMealName());

        if (existingMeal.isPresent()) {
            return existingMeal.get();
        }

        Meal meal = new Meal();

        meal.setMealName(dto.getMealName());
        meal.setDescription(dto.getDescription());
        meal.setCategory(dto.getCategory());

        meal.setCalories(dto.getCalories());
        meal.setProtein(dto.getProtein());
        meal.setCarbs(dto.getCarbs());
        meal.setFats(dto.getFats());

        meal.setMealType(dto.getMealType());
        meal.setIngredients(dto.getIngredients());
        meal.setRecipe(dto.getRecipe());

        meal.setPreparationTime(dto.getPreparationTime());
        meal.setIsVeg(dto.getIsVeg());

        meal.setCreatedBy(user);

        return mealRepository.save(meal);
    }
    private void addIngredients(Meal meal, Set<String> groceryItems) {

        if (meal == null || meal.getIngredients() == null) {
            return;
        }

        String[] ingredients = meal.getIngredients().split(",");

        for (String ingredient : ingredients) {
            groceryItems.add(ingredient.trim());
        }
    }

    @Override
    public MealPlanResponseDTO createMealPlan(MealPlanRequestDTO requestDTO) {

        User user = userRepository.findById(requestDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Meal breakfast = mealRepository.findById(requestDTO.getBreakfastId())
                .orElseThrow(() -> new ResourceNotFoundException("Breakfast meal not found"));

        Meal lunch = mealRepository.findById(requestDTO.getLunchId())
                .orElseThrow(() -> new ResourceNotFoundException("Lunch meal not found"));

        Meal snack = mealRepository.findById(requestDTO.getSnackId())
                .orElseThrow(() -> new ResourceNotFoundException("Snack meal not found"));

        Meal dinner = mealRepository.findById(requestDTO.getDinnerId())
                .orElseThrow(() -> new ResourceNotFoundException("Dinner meal not found"));

        MealPlan mealPlan = new MealPlan();

        mealPlan.setUser(user);

        mealPlan.setMealDate(requestDTO.getMealDate());
        mealPlan.setBreakfast(breakfast);
        mealPlan.setLunch(lunch);
        mealPlan.setSnack(snack);
        mealPlan.setDinner(dinner);
        mealPlan.setGeneratedBy(requestDTO.getGeneratedBy());
        mealPlan.setStatus(requestDTO.getStatus());

        MealPlan savedMealPlan = mealPlanRepository.save(mealPlan);

        return mapToResponse(savedMealPlan);
    }

    @Override
    public List<MealPlanResponseDTO> getAllMealPlans() {

        return mealPlanRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    @Override
    public List<MealPlanResponseDTO> getWeeklyMealPlans(String email) {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return mealPlanRepository
                .findByUserIdOrderByMealDateDesc(user.getId())
                .stream()
                .limit(7)
                .map(this::mapToResponse)
                .toList();
    }
    @Override
    public MealPlanResponseDTO getMealPlanById(Long id) {

        MealPlan mealPlan = mealPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Meal Plan not found"));

        return mapToResponse(mealPlan);
    }

    @Override
    public MealPlanResponseDTO updateMealPlan(Long id,
                                              MealPlanRequestDTO requestDTO) {

        MealPlan mealPlan = mealPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Meal Plan not found"));

        User user = userRepository.findById(requestDTO.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Meal breakfast = mealRepository.findById(requestDTO.getBreakfastId())
                .orElseThrow(() -> new ResourceNotFoundException("Breakfast meal not found"));

        Meal lunch = mealRepository.findById(requestDTO.getLunchId())
                .orElseThrow(() -> new ResourceNotFoundException("Lunch meal not found"));

        Meal snack = mealRepository.findById(requestDTO.getSnackId())
                .orElseThrow(() -> new ResourceNotFoundException("Snack meal not found"));

        Meal dinner = mealRepository.findById(requestDTO.getDinnerId())
                .orElseThrow(() -> new ResourceNotFoundException("Dinner meal not found"));

        mealPlan.setUser(user);
        mealPlan.setMealDate(requestDTO.getMealDate());
        mealPlan.setBreakfast(breakfast);
        mealPlan.setLunch(lunch);
        mealPlan.setSnack(snack);
        mealPlan.setDinner(dinner);
        mealPlan.setGeneratedBy(requestDTO.getGeneratedBy());
        mealPlan.setStatus(requestDTO.getStatus());

        MealPlan updatedMealPlan = mealPlanRepository.save(mealPlan);

        return mapToResponse(updatedMealPlan);
    }
    private double getCalories(Meal meal) {
        return meal != null ? meal.getCalories() : 0;
    }
    private double getProtein(Meal meal) {
        return meal != null ? meal.getProtein() : 0;
    }
    private double getCarbs(Meal meal) {
        return meal != null ? meal.getCarbs() : 0;
    }
    private double getFats(Meal meal) {
        return meal != null ? meal.getFats() : 0;
    }
    @Override
    public MealPlanResponseDTO getTodayMealPlan(Long userId) {

        MealPlan mealPlan = mealPlanRepository
                .findFirstByUserIdAndMealDateOrderByIdDesc(userId, LocalDate.now())
                .orElseThrow(() ->
                        new ResourceNotFoundException("No meal plan found for today"));

        return mapToResponse(mealPlan);
    }
    @Override
    public GenerateMealPlanResponseDTO getTodayMealPlan(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        MealPlan mealPlan = mealPlanRepository
                .findFirstByUserIdAndMealDateOrderByIdDesc(user.getId(), LocalDate.now())
                .orElseThrow(() ->
                        new ResourceNotFoundException("No meal plan found for today"));

        GenerateMealPlanResponseDTO response = new GenerateMealPlanResponseDTO();

        response.setBreakfast(toAiMealDTO(mealPlan.getBreakfast()));
        response.setLunch(toAiMealDTO(mealPlan.getLunch()));
        response.setSnack(toAiMealDTO(mealPlan.getSnack()));
        response.setDinner(toAiMealDTO(mealPlan.getDinner()));

        return response;
    }
    @Override
    public GroceryListResponseDTO generateGroceryList(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        List<MealPlan> mealPlans =
                mealPlanRepository.findByUserIdOrderByMealDateDesc(user.getId());

        Set<String> groceryItems = new HashSet<>();

        for (MealPlan mealPlan : mealPlans) {

            addIngredients(mealPlan.getBreakfast(), groceryItems);
            addIngredients(mealPlan.getLunch(), groceryItems);
            addIngredients(mealPlan.getSnack(), groceryItems);
            addIngredients(mealPlan.getDinner(), groceryItems);
        }

        return new GroceryListResponseDTO(
                new ArrayList<>(groceryItems)
        );
    }
    @Override
    public NutritionSummaryResponseDTO getNutritionSummary(Long userId) {

        List<MealPlan> mealPlans =
                mealPlanRepository.findByUserIdOrderByMealDateDesc(userId);

        double totalCalories = 0;
        double totalProtein = 0;
        double totalCarbs = 0;
        double totalFats = 0;

        for (MealPlan mealPlan : mealPlans) {

            totalCalories += getCalories(mealPlan.getBreakfast());
            totalCalories += getCalories(mealPlan.getLunch());
            totalCalories += getCalories(mealPlan.getSnack());
            totalCalories += getCalories(mealPlan.getDinner());

            totalProtein += getProtein(mealPlan.getBreakfast());
            totalProtein += getProtein(mealPlan.getLunch());
            totalProtein += getProtein(mealPlan.getSnack());
            totalProtein += getProtein(mealPlan.getDinner());

            totalCarbs += getCarbs(mealPlan.getBreakfast());
            totalCarbs += getCarbs(mealPlan.getLunch());
            totalCarbs += getCarbs(mealPlan.getSnack());
            totalCarbs += getCarbs(mealPlan.getDinner());

            totalFats += getFats(mealPlan.getBreakfast());
            totalFats += getFats(mealPlan.getLunch());
            totalFats += getFats(mealPlan.getSnack());
            totalFats += getFats(mealPlan.getDinner());
        }

        return new NutritionSummaryResponseDTO(
                totalCalories,
                totalProtein,
                totalCarbs,
                totalFats
        );
    }


    @Override
    public void deleteMealPlan(Long id) {

        MealPlan mealPlan = mealPlanRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Meal Plan not found"));

        mealPlanRepository.delete(mealPlan);
    }
    @Override
    public GenerateMealPlanResponseDTO generateMealPlan(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Long userId = user.getId();

        UserPreference preference = userPreferenceRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User Preference not found"));
        String prompt = """
Generate a healthy meal plan for the following user.

Diet Type: %s
Goal: %s
Budget: %s
Region: %s
Allergies: %s
Disliked Foods: %s
Meals Per Day: %d
Spicy Food: %s
Seasonal Food: %s

Provide the response ONLY in valid JSON.

Format:



{
  "breakfast": {
    "mealName": "",
    "description": "",
    "category": "Breakfast",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fats": 0,
    "mealType": "",
    "ingredients": "",
    "recipe": "",
    "preparationTime": 0,
    "isVeg": true
  },
  "lunch": {
    "mealName": "",
    "description": "",
    "category": "Lunch",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fats": 0,
    "mealType": "",
    "ingredients": "",
    "recipe": "",
    "preparationTime": 0,
    "isVeg": true
  },
  "snack": {
    "mealName": "",
    "description": "",
    "category": "Snack",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fats": 0,
    "mealType": "",
    "ingredients": "",
    "recipe": "",
    "preparationTime": 0,
    "isVeg": true
  },
  "dinner": {
    "mealName": "",
    "description": "",
    "category": "Dinner",
    "calories": 0,
    "protein": 0,
    "carbs": 0,
    "fats": 0,
    "mealType": "",
    "ingredients": "",
    "recipe": "",
    "preparationTime": 0,
    "isVeg": true
  }
}

Rules:
- Return ONLY valid JSON.
- No markdown.
- No explanation.
- Numeric fields must be numbers.
- Boolean fields must be true/false.
- Do not add extra text before or after the JSON.
- Meals should be practical, healthy, affordable and suitable for India.
- Meal names must be short, natural and easy to understand.
- Keep meal names between 2 and 6 words.
- Use locally familiar dishes based on the user's region.
- Avoid fancy, luxury, premium, gourmet or marketing-style names.
- Do not include preparation methods or long ingredient lists in the meal name.
""".formatted(
                preference.getDietType(),
                preference.getGoal(),
                preference.getBudget(),
                preference.getRegion(),
                preference.getAllergies(),
                preference.getDislikedFoods(),
                preference.getMealsPerDay(),
                preference.getSpicyFood(),
                preference.getSeasonalFood()
        );
        String aiResponse = geminiService.generateContent(prompt);

// Markdown fences clean karo agar AI ne bheje hon
        String cleanedJson = aiResponse
                .replaceAll("(?s)^```json\\s*", "")
                .replaceAll("(?s)^```\\s*", "")
                .replaceAll("(?s)\\s*```$", "")
                .trim();

        ObjectMapper objectMapper = new ObjectMapper();
        GenerateMealPlanResponseDTO response;

        try {
            response = objectMapper.readValue(
                    cleanedJson,
                    GenerateMealPlanResponseDTO.class
            );
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse AI response", e);
        }

        Meal breakfast = saveMeal(response.getBreakfast(), user);
        Meal lunch = saveMeal(response.getLunch(), user);
        Meal snack = saveMeal(response.getSnack(), user);
        Meal dinner = saveMeal(response.getDinner(), user);

        MealPlan mealPlan = new MealPlan();

        mealPlan.setUser(user);

        mealPlan.setMealDate(LocalDate.now());

        mealPlan.setBreakfast(breakfast);
        mealPlan.setLunch(lunch);
        mealPlan.setSnack(snack);
        mealPlan.setDinner(dinner);

        mealPlan.setGeneratedBy("AI");
        mealPlan.setStatus("GENERATED");
        mealPlanRepository.save(mealPlan);

        return response;
    }
    private AiMealDTO toAiMealDTO(Meal meal) {

        AiMealDTO dto = new AiMealDTO();

        dto.setMealName(meal.getMealName());
        dto.setDescription(meal.getDescription());
        dto.setCategory(meal.getCategory());
        dto.setCalories(meal.getCalories());
        dto.setProtein(meal.getProtein());
        dto.setCarbs(meal.getCarbs());
        dto.setFats(meal.getFats());
        dto.setMealType(meal.getMealType());
        dto.setIngredients(meal.getIngredients());
        dto.setRecipe(meal.getRecipe());
        dto.setPreparationTime(meal.getPreparationTime());
        dto.setIsVeg(meal.getIsVeg());

        return dto;
    }
    private MealPlanResponseDTO mapToResponse(MealPlan mealPlan) {

        MealPlanResponseDTO response = new MealPlanResponseDTO();

        response.setId(mealPlan.getId());
        response.setUserName(mealPlan.getUser().getFullName());
        response.setMealDate(mealPlan.getMealDate());

        response.setBreakfast(mealPlan.getBreakfast().getMealName());
        response.setLunch(mealPlan.getLunch().getMealName());
        response.setSnack(mealPlan.getSnack().getMealName());
        response.setDinner(mealPlan.getDinner().getMealName());

        response.setGeneratedBy(mealPlan.getGeneratedBy());
        response.setStatus(mealPlan.getStatus());

        return response;
    }
}