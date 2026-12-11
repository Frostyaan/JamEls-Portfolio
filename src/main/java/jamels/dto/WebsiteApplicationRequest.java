package jamels.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import jamels.exception.ContactPatterns;

public record WebsiteApplicationRequest(
        @NotBlank @Size(max = 100) @Pattern(regexp = ContactPatterns.PERSON_NAME) String name,
        @NotBlank @Size(max = 32) @Pattern(regexp = ContactPatterns.PHONE) String phone,
        @NotBlank @Size(max = 100) String courseName
) { }
