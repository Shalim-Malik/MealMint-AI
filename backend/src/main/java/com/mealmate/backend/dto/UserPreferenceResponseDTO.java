package com.mealmate.backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserPreferenceResponseDTO {

    private Long id;

    private String userName;

    private String dietType;

    private String goal;

    private String budget;

    private String allergies;

    private String dislikedFoods;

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

    private String city;

    private String state;

    private Boolean hosteller;

    private String hostelMessTiming;

    private Integer waterGoal;

    private Boolean workout;

    private String workoutTime;
}