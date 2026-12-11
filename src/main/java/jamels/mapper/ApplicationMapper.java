package jamels.mapper;

import jamels.dto.ApplicationResponse;
import jamels.model.Application;
import jamels.model.Course;
import jamels.model.User;
import org.springframework.stereotype.Component;

@Component
public class ApplicationMapper {
    private final CourseMapper courseMapper;

    public ApplicationMapper(CourseMapper courseMapper) {
        this.courseMapper = courseMapper;
    }

    public Application toModel(User user, Course course) {
        Application application = new Application();
        application.setUser(user);
        application.setCourse(course);
        return application;
    }

    public ApplicationResponse toResponse(Application application) {
        User user = application.getUser();
        return new ApplicationResponse(
                application.getId(),
                user.getName(),
                user.getSurname(),
                user.getPhone(),
                courseMapper.toResponse(application.getCourse())
        );
    }
}
