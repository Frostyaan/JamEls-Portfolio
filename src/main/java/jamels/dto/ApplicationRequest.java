package jamels.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import jamels.exception.ContactPatterns;
import lombok.Getter;

@Getter
public class ApplicationRequest {
    @NotBlank(message = "{validation.application.name.required}")
    @Size(max = 100, message = "{validation.application.name.size}")
    @Pattern(regexp = ContactPatterns.PERSON_NAME, message = "{validation.application.name.pattern}")
    private String name;

    @NotBlank(message = "{validation.application.surname.required}")
    @Size(max = 100, message = "{validation.application.surname.size}")
    @Pattern(regexp = ContactPatterns.PERSON_NAME, message = "{validation.application.surname.pattern}")
    private String surname;

    @NotBlank(message = "{validation.application.phone.required}")
    @Size(max = 32, message = "{validation.application.phone.size}")
    @Pattern(regexp = ContactPatterns.PHONE, message = "{validation.application.phone.pattern}")
    private String phone;

    @NotNull(message = "{validation.application.course-id.required}")
    @Positive(message = "{validation.application.course-id.positive}")
    private Integer courseId;

    public void setName(String name) {
        this.name = trim(name);
    }

    public void setSurname(String surname) {
        this.surname = trim(surname);
    }

    public void setPhone(String phone) {
        this.phone = trim(phone);
    }

    public void setCourseId(Integer courseId) {
        this.courseId = courseId;
    }

    private static String trim(String value) {
        return value == null ? null : value.trim();
    }
}
