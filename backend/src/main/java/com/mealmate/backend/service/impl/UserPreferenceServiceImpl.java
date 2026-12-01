package com.mealmate.backend.service.impl;

import com.mealmate.backend.dto.UserPreferenceRequestDTO;
import com.mealmate.backend.dto.UserPreferenceResponseDTO;
import com.mealmate.backend.entity.User;
import com.mealmate.backend.entity.UserPreference;
import com.mealmate.backend.exception.ResourceNotFoundException;
import com.mealmate.backend.repository.UserPreferenceRepository;
import com.mealmate.backend.repository.UserRepository;
import com.mealmate.backend.service.UserPreferenceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

@Service
@RequiredArgsConstructor
public class UserPreferenceServiceImpl implements UserPreferenceService {

    private final UserPreferenceRepository userPreferenceRepository;
    private final UserRepository userRepository;

    @Override
    public UserPreferenceResponseDTO savePreference(UserPreferenceRequestDTO requestDTO) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserPreference preference = userPreferenceRepository.findByUserId(user.getId())
                .orElseGet(UserPreference::new);
        preference.setUser(user);
        preference.setDietType(requestDTO.getDietType());
        preference.setGoal(requestDTO.getGoal());
        preference.setBudget(requestDTO.getBudget());
        preference.setAllergies(requestDTO.getAllergies());
        preference.setDislikedFoods(requestDTO.getDislikedFoods());
        preference.setMealsPerDay(requestDTO.getMealsPerDay());
        preference.setSpicyFood(requestDTO.getSpicyFood());
        preference.setSeasonalFood(requestDTO.getSeasonalFood());
        preference.setAiAutoUpdate(requestDTO.getAiAutoUpdate());

        preference.setActivityLevel(requestDTO.getActivityLevel());
        preference.setOccupation(requestDTO.getOccupation());

        preference.setWakeUpTime(requestDTO.getWakeUpTime());
        preference.setBreakfastTime(requestDTO.getBreakfastTime());
        preference.setLunchTime(requestDTO.getLunchTime());
        preference.setDinnerTime(requestDTO.getDinnerTime());
        preference.setSleepTime(requestDTO.getSleepTime());

        preference.setWorkStartTime(requestDTO.getWorkStartTime());
        preference.setWorkEndTime(requestDTO.getWorkEndTime());

        preference.setCity(requestDTO.getCity());
        preference.setState(requestDTO.getState());
        preference.setRegion(requestDTO.getCity() + ", " + requestDTO.getState());

        preference.setHosteller(requestDTO.getHosteller());
        preference.setHostelMessTiming(requestDTO.getHostelMessTiming());

        preference.setWaterGoal(requestDTO.getWaterGoal());

        preference.setWorkout(requestDTO.getWorkout());
        preference.setWorkoutTime(requestDTO.getWorkoutTime());

        UserPreference savedPreference = userPreferenceRepository.save(preference);

        return mapToResponse(savedPreference);
    }

    @Override
    public UserPreferenceResponseDTO getPreferenceByUserId(Long userId) {

        UserPreference preference = userPreferenceRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User Preference not found"));

        return mapToResponse(preference);
    }

    @Override
    public UserPreferenceResponseDTO updatePreference(Long userId,
                                                      UserPreferenceRequestDTO requestDTO) {

        UserPreference preference = userPreferenceRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User Preference not found"));

        preference.setDietType(requestDTO.getDietType());
        preference.setGoal(requestDTO.getGoal());
        preference.setBudget(requestDTO.getBudget());
        preference.setAllergies(requestDTO.getAllergies());
        preference.setDislikedFoods(requestDTO.getDislikedFoods());
        preference.setMealsPerDay(requestDTO.getMealsPerDay());
        preference.setSpicyFood(requestDTO.getSpicyFood());
        preference.setSeasonalFood(requestDTO.getSeasonalFood());
        preference.setAiAutoUpdate(requestDTO.getAiAutoUpdate());

        preference.setActivityLevel(requestDTO.getActivityLevel());
        preference.setOccupation(requestDTO.getOccupation());

        preference.setWakeUpTime(requestDTO.getWakeUpTime());
        preference.setBreakfastTime(requestDTO.getBreakfastTime());
        preference.setLunchTime(requestDTO.getLunchTime());
        preference.setDinnerTime(requestDTO.getDinnerTime());
        preference.setSleepTime(requestDTO.getSleepTime());

        preference.setWorkStartTime(requestDTO.getWorkStartTime());
        preference.setWorkEndTime(requestDTO.getWorkEndTime());

        preference.setCity(requestDTO.getCity());
        preference.setState(requestDTO.getState());

        preference.setHosteller(requestDTO.getHosteller());
        preference.setHostelMessTiming(requestDTO.getHostelMessTiming());

        preference.setWaterGoal(requestDTO.getWaterGoal());

        preference.setWorkout(requestDTO.getWorkout());
        preference.setWorkoutTime(requestDTO.getWorkoutTime());

        UserPreference updatedPreference = userPreferenceRepository.save(preference);

        return mapToResponse(updatedPreference);
    }

    @Override
    public void deletePreference(Long userId) {

        UserPreference preference = userPreferenceRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User Preference not found"));

        userPreferenceRepository.delete(preference);
    }

    private UserPreferenceResponseDTO mapToResponse(UserPreference preference) {

        UserPreferenceResponseDTO response = new UserPreferenceResponseDTO();

        response.setId(preference.getId());
        response.setUserName(preference.getUser().getFullName());
        response.setDietType(preference.getDietType());
        response.setGoal(preference.getGoal());
        response.setBudget(preference.getBudget());
        response.setActivityLevel(preference.getActivityLevel());
        response.setOccupation(preference.getOccupation());

        response.setWakeUpTime(preference.getWakeUpTime());
        response.setBreakfastTime(preference.getBreakfastTime());
        response.setLunchTime(preference.getLunchTime());
        response.setDinnerTime(preference.getDinnerTime());
        response.setSleepTime(preference.getSleepTime());

        response.setWorkStartTime(preference.getWorkStartTime());
        response.setWorkEndTime(preference.getWorkEndTime());

        response.setCity(preference.getCity());
        response.setState(preference.getState());

        response.setHosteller(preference.getHosteller());
        response.setHostelMessTiming(preference.getHostelMessTiming());

        response.setWaterGoal(preference.getWaterGoal());

        response.setWorkout(preference.getWorkout());
        response.setWorkoutTime(preference.getWorkoutTime());
        response.setAllergies(preference.getAllergies());
        response.setDislikedFoods(preference.getDislikedFoods());
        response.setMealsPerDay(preference.getMealsPerDay());
        response.setSpicyFood(preference.getSpicyFood());
        response.setSeasonalFood(preference.getSeasonalFood());
        response.setAiAutoUpdate(preference.getAiAutoUpdate());

        return response;
    }
}
