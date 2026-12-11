package jamels.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import jamels.exception.ContactPatterns;

public record ReviewRequest(
        @NotBlank @Size(max = 100) String authorName,
        @NotBlank @Size(max = 32) @Pattern(regexp = ContactPatterns.PHONE) String authorRole,
        @NotBlank @Size(max = 1200) String message
) { }
