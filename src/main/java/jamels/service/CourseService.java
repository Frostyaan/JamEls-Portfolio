package jamels.service;

import jamels.dto.CourseRequest;
import jamels.dto.CourseResponse;

import java.util.List;

/** Контракт бизнес-операций с курсами, независимый от конкретной реализации. */
public interface CourseService {
    /** Получает все курсы в формате DTO, безопасном для отдачи клиенту. */
    List<CourseResponse> findAll();

    /** Создаёт курс из данных запроса и возвращает сохранённый результат. */
    CourseResponse createCourse(CourseRequest request);

}
