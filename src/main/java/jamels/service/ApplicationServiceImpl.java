package jamels.service;

import jamels.dto.ApplicationRequest;
import jamels.dto.ApplicationResponse;
import jamels.dto.UserRequest;
import jamels.dto.WebsiteApplicationRequest;
import jamels.config.Messages;
import jamels.exception.CourseNotFoundException;
import jamels.mapper.ApplicationMapper;
import jamels.mapper.UserMapper;
import jamels.model.Application;
import jamels.model.Course;
import jamels.model.User;
import jamels.repository.ApplicationRepository;
import jamels.repository.CourseRepository;
import jamels.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ApplicationServiceImpl implements ApplicationService {
    private final ApplicationRepository applicationRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final ApplicationMapper applicationMapper;
    private final UserMapper userMapper;
    private final PhoneLock phoneLock;
    private final Messages messages;
    private final TelegramNotifier telegramNotifier;

    public ApplicationServiceImpl(
            ApplicationRepository applicationRepository,
            CourseRepository courseRepository,
            UserRepository userRepository,
            ApplicationMapper applicationMapper,
            UserMapper userMapper,
            PhoneLock phoneLock,
            Messages messages,
            TelegramNotifier telegramNotifier
    ) {
        this.applicationRepository = applicationRepository;
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
        this.applicationMapper = applicationMapper;
        this.userMapper = userMapper;
        this.phoneLock = phoneLock;
        this.messages = messages;
        this.telegramNotifier = telegramNotifier;
    }

    @Override
    @Transactional
    public ApplicationResponse createApplication(ApplicationRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new CourseNotFoundException(messages.get("error.course.not-found", request.getCourseId())));

        String phone = request.getPhone();
        // The phone number is the user identity. A later application keeps the stored name.
        phoneLock.lock(phone);
        User user = userRepository.findByPhone(phone)
                .orElseGet(() -> userRepository.save(userMapper.toModel(
                        new UserRequest(request.getName(), request.getSurname(), phone)
                )));

        Application application = applicationMapper.toModel(user, course);
        ApplicationResponse response = applicationMapper.toResponse(applicationRepository.save(application));
        telegramNotifier.notifyNewApplication(response);
        return response;
    }

    @Override
    @Transactional
    public ApplicationResponse createWebsiteApplication(WebsiteApplicationRequest request) {
        Course course = courseRepository.findFirstByNameIgnoreCase(request.courseName().trim())
                .orElseGet(() -> {
                    Course created = new Course();
                    created.setName(request.courseName().trim());
                    return courseRepository.save(created);
                });
        String phone = request.phone().trim();
        phoneLock.lock(phone);
        User user = userRepository.findByPhone(phone)
                .orElseGet(() -> userMapper.toModel(new UserRequest(request.name().trim(), "", phone)));
        // A public submission must not modify an existing user's identity by phone number.
        user = userRepository.save(user);
        ApplicationResponse response = applicationMapper.toResponse(applicationRepository.save(applicationMapper.toModel(user, course)));
        telegramNotifier.notifyNewApplication(response);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationResponse> findAll() {
        return applicationRepository.findAll().stream()
                .map(applicationMapper::toResponse)
                .toList();
    }
}
