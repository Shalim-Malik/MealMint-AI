
package com.mealmate.backend.controller;

import com.mealmate.backend.dto.UserRequestDTO;
import com.mealmate.backend.dto.UserResponseDTO;
import com.mealmate.backend.dto.ProfileUpdateRequestDTO;
import com.mealmate.backend.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Get logged-in user's profile
    @GetMapping("/me")
    public UserResponseDTO getMyProfile(
            @AuthenticationPrincipal UserDetails userDetails) {

        return userService.getUserByEmail(userDetails.getUsername());
    }

    // Update logged-in user's profile
    @PutMapping("/me")
    public ResponseEntity<UserResponseDTO> updateMyProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ProfileUpdateRequestDTO requestDTO) {

        UserResponseDTO updatedProfile =
                userService.updateMyProfile(
                        userDetails.getUsername(),
                        requestDTO
                );

        return ResponseEntity.ok(updatedProfile);
    }

    @PostMapping
    public UserResponseDTO registerUser(
            @Valid @RequestBody UserRequestDTO requestDTO) {

        return userService.registerUser(requestDTO);
    }

    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    public UserResponseDTO getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDTO> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserRequestDTO requestDTO) {

        return ResponseEntity.ok(
                userService.updateUser(id, requestDTO)
        );
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return "User Deleted Successfully";
    }
}
