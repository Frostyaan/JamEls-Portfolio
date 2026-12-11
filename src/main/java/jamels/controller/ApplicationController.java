package jamels.controller;

import jakarta.validation.Valid;
import jamels.dto.ApplicationRequest;
import jamels.dto.ApplicationResponse;
import jamels.dto.WebsiteApplicationRequest;
import jamels.service.ApplicationService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

import java.util.List;
/** HTTP-вход для заявок на курсы: принимает JSON и делегирует сценарии сервису. */
@RestController
public class ApplicationController {
    @GetMapping("/api/admin/session")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void checkAdminSession() {
    }

    /** Сервис инкапсулирует создание и чтение заявок. */
    private final ApplicationService applicationService;


    /** Spring внедряет сервис через конструктор. */
    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    /** Обрабатывает GET /api/applications и возвращает все заявки. */
    @GetMapping("/api/applications")
    public List<ApplicationResponse> getApplication() {
        return applicationService.findAll();
    }

    /** Принимает POST-заявку и проверяет её поля перед передачей в сервис. */
    @PostMapping("/api/applications")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void postApplication(@Valid @RequestBody ApplicationRequest request) {
        applicationService.createApplication(request);
    }

    @PostMapping("/api/website-applications")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void postWebsiteApplication(@Valid @RequestBody WebsiteApplicationRequest request) {
        applicationService.createWebsiteApplication(request);
    }
}
