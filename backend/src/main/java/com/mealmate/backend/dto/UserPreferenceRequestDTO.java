package com.mealmate.backend.dto;

import lombok.Getter;
import lombok.Setter;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Getter
@Setter
public class UserPreferenceRequestDTO {

    //private Long userId;

    @NotBlank(message = "Diet type is required")
    private String dietType;

    @NotBlank(message = "Goal is required")
    private String goal;

    @NotBlank(message = "Budget is required")
    private String budget;

    private String allergies;

    private String dislikedFoods;

    @NotNull(message = "Meals per day is required")
    @Min(value = 3, message = "Choose at least 3 meals per day")
    @Max(value = 6, message = "Choose no more than 6 meals per day")
    private Integer mealsPerDay;

    private Boolean spicyFood;

    private Boolean seasonalFood;

    private Boolean aiAutoUpdate;

    private String activityLevel;

    private String occupation;

    private String wakeUpTime;

    private String breakfastTime;

    private String lunchTime;

    private String dinnerTime;

    private String sleepTime;

    private String workStartTime;

    private String workEndTime;

    @NotBlank(message = "City is required")
    private String city;

    @NotBlank(message = "State is required")
    private String state;

    private Boolean hosteller;

    private String hostelMessTiming;

    private Integer waterGoal;

    private Boolean workout;

    private String workoutTime;
}
