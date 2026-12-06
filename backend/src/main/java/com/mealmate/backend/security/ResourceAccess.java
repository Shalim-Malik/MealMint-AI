package com.mealmate.backend.security;

import com.mealmate.backend.repository.MealPlanRepository;
import com.mealmate.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component("resourceAccess")
@RequiredArgsConstructor
public class ResourceAccess {

    private final UserRepository userRepository;
    private final MealPlanRepository mealPlanRepository;

    public boolean isCurrentUser(Long userId, Authentication authentication) {
        if (authentication == null) {
            return false;
        }

        return isAdmin(authentication) || userRepository.findByEmail(authentication.getName())
                .map(user -> user.getId().equals(userId))
                .orElse(false);
    }

    public boolean ownsMealPlan(Long mealPlanId, Authentication authentication) {
        if (authentication == null) {
            return false;
        }

        return isAdmin(authentication) || mealPlanRepository.findById(mealPlanId)
                .map(plan -> plan.getUser().getEmail().equals(authentication.getName()))
                .orElse(false);
    }

    public boolean canUpdateMealPlan(
            Long mealPlanId,
            Long requestedUserId,
            Authentication authentication) {

        if (authentication == null) {
            return false;
        }

        return isAdmin(authentication) || mealPlanRepository.findById(mealPlanId)
                .map(plan -> plan.getUser().getEmail().equals(authentication.getName())
                        && plan.getUser().getId().equals(requestedUserId))
                .orElse(false);
    }

    private boolean isAdmin(Authentication authentication) {
        return authentication != null && authentication.getAuthorities().stream()
                .anyMatch(authority -> "ROLE_ADMIN".equals(authority.getAuthority()));
    }
}
