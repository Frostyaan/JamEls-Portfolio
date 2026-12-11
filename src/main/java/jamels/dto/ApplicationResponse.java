package jamels.dto;

public record ApplicationResponse(
        Long id,
        String name,
        String surname,
        String phone,
        CourseResponse course
) {
}
