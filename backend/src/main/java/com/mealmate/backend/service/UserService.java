
package com.mealmate.backend.service;

import com.mealmate.backend.dto.UserRequestDTO;
import com.mealmate.backend.dto.UserResponseDTO;
import com.mealmate.backend.dto.ProfileUpdateRequestDTO;

import java.util.List;

public interface UserService {

    UserResponseDTO registerUser(UserRequestDTO requestDTO);

    List<UserResponseDTO> getAllUsers();

    UserResponseDTO getUserById(Long id);

    UserResponseDTO getUserByEmail(String email);

    UserResponseDTO updateUser(Long id, UserRequestDTO requestDTO);
    UserResponseDTO updateMyProfile(
            String email,
            ProfileUpdateRequestDTO requestDTO
    );

    void deleteUser(Long id);
}
