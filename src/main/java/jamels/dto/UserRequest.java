package jamels.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import jamels.exception.ContactPatterns;

public record UserRequest(
        @NotBlank(message = "Name is required")
        @Size(max = 100, message = "Name must be at most 100 characters")
        @Pattern(regexp = ContactPatterns.PERSON_NAME, message = "Name contains invalid characters")
        String name,
        @NotBlank(message = "Surname is required")
        @Size(max = 100, message = "Surname must be at most 100 characters")
        @Pattern(regexp = ContactPatterns.PERSON_NAME, message = "Surname contains invalid characters")
        String surname,
        @NotBlank(message = "Phone is required")
        @Size(max = 32, message = "Phone must be at most 32 characters")
        @Pattern(regexp = ContactPatterns.PHONE, message = "Invalid phone number")
        String phone
) {
    public UserRequest {
        name = name == null ? null : name.trim();
        surname = surname == null ? null : surname.trim();
        phone = phone == null ? null : phone.trim();
    }
}
