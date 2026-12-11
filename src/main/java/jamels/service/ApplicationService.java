package jamels.service;

import jamels.dto.ApplicationRequest;
import jamels.dto.ApplicationResponse;
import jamels.dto.WebsiteApplicationRequest;

import java.util.List;

/** Контракт сценариев работы с заявками на курсы. */
public interface ApplicationService {
    /** Создаёт заявку, при необходимости предварительно создавая пользователя. */
    ApplicationResponse createApplication(ApplicationRequest request);

    ApplicationResponse createWebsiteApplication(WebsiteApplicationRequest request);

    /** Возвращает все заявки в виде DTO для API. */
    List<ApplicationResponse> findAll();
}
