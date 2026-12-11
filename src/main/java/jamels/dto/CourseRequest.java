package jamels.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CourseRequest(
        @NotBlank(message = "{validation.course.name.required}")
        @Size(max = 100, message = "{validation.course.name.size}")
        String name
) {
    public CourseRequest {
        name = name == null ? null : name.trim();
    }
}
