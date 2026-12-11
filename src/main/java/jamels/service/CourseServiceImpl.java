package jamels.service;

import jamels.dto.CourseRequest;
import jamels.dto.CourseResponse;
import jamels.mapper.CourseMapper;
import jamels.model.Course;
import jamels.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;
    private final CourseMapper courseMapper;

    public CourseServiceImpl(CourseRepository courseRepository, CourseMapper courseMapper) {
        this.courseRepository = courseRepository;
        this.courseMapper = courseMapper;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseResponse> findAll() {
        return courseRepository.findAll().stream()
                .map(courseMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        Course course = courseMapper.toModel(request);
        return courseMapper.toResponse(courseRepository.save(course));
    }
}
