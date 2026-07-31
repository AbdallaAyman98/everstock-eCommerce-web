package org.example.controller;

import org.example.ApiPaths;
import org.example.dtos.response.AvailabilityResponse;
import org.example.exception.ApiSuccess;
import org.example.service.ProfileService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiPaths.API_V1_PROFILES)
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/exists/username/{username}")
    public ApiSuccess<AvailabilityResponse> checkUsernameAvailability(
            @PathVariable String username
    ) {
        boolean available = !profileService.usernameExists(username);

        return new ApiSuccess<>(
                HttpStatus.OK.value(),
                "USERNAME_AVAILABILITY_CHECK_SUCCESS",
                "Username availability checked successfully",
                new AvailabilityResponse(available)
        );
    }

    @GetMapping("/exists/email/{email}")
    public ApiSuccess<AvailabilityResponse> checkEmailAvailability(
            @PathVariable String email
    ) {
        boolean available = !profileService.emailExists(email);

        return new ApiSuccess<>(
                HttpStatus.OK.value(),
                "EMAIL_AVAILABILITY_CHECK_SUCCESS",
                "Email availability checked successfully",
                new AvailabilityResponse(available)
        );
    }
}