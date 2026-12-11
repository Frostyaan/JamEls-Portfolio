package jamels.controller;

import jakarta.validation.Valid;
import jamels.dto.CourseRequest;
import jamels.dto.CourseResponse;
import jamels.service.CourseService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** HTTP-вход для работы с курсами: принимает запросы и отдаёт JSON-ответы. */
@RestController
public class CourseController {
    /** Сервис содержит операции с курсами; контроллер не обращается к БД напрямую. */
    private final CourseService courseService;

    /** Spring передаёт реализацию сервиса через конструктор. */
    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    /** Обрабатывает GET /api/courses и возвращает все курсы как JSON. */
    @GetMapping("/api/courses")
    public List<CourseResponse> getCourses() {
        return courseService.findAll();
    }

    /** @RequestBody читает JSON в DTO, а @Valid запускает проверки из CourseRequest. */
    @PostMapping("/api/courses")
    public CourseResponse postCourse(@Valid @RequestBody CourseRequest request) {
        return courseService.createCourse(request);
    }
}
