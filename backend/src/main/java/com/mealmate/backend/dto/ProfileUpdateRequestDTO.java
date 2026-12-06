package com.mealmate.backend.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class ProfileUpdateRequestDTO {

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 50)
    private String fullName;

    @NotBlank(message = "Phone number is required")
    @Pattern(
            regexp = "^[0-9+() -]{7,20}$",
            message = "Invalid phone number"
    )
    private String phoneNumber;

    private LocalDate dateOfBirth;

    private String gender;

    @Positive(message = "Height must be positive")
    private Double heightCm;

    @Positive(message = "Weight must be positive")
    private Double weightKg;

    private String city;

    private String state;

    private String country;
}