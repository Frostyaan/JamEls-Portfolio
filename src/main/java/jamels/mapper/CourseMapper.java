package jamels.mapper;

import jamels.dto.CourseRequest;
import jamels.dto.CourseResponse;
import jamels.model.Course;
import org.springframework.stereotype.Component;

@Component
public class CourseMapper {

    public Course toModel(CourseRequest request) {
        Course course = new Course();
        String name = request.name();
        course.setName(name == null ? null : name.trim());
        return course;
    }

    public CourseResponse toResponse(Course course) {
        return new CourseResponse(course.getId(), course.getName());
    }
}
