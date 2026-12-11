package jamels;

import jamels.config.CorsProperties;
import jamels.config.Messages;
import jamels.dto.WebsiteApplicationRequest;
import jamels.mapper.ApplicationMapper;
import jamels.mapper.UserMapper;
import jamels.model.Application;
import jamels.model.Course;
import jamels.model.User;
import jamels.repository.ApplicationRepository;
import jamels.repository.CourseRepository;
import jamels.repository.UserRepository;
import jamels.service.ApplicationServiceImpl;
import jamels.service.PhoneLock;
import jamels.service.TelegramNotifier;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class ApplicationPrivacyTest {
    @Test void publicApplicationCannotRenameExistingUser() {
        var applications = mock(ApplicationRepository.class);
        var courses = mock(CourseRepository.class);
        var users = mock(UserRepository.class);
        var mapper = mock(ApplicationMapper.class);
        var userMapper = mock(UserMapper.class);
        var notifier = mock(TelegramNotifier.class);
        var service = new ApplicationServiceImpl(applications, courses, users, mapper, userMapper,
                mock(PhoneLock.class), mock(Messages.class), notifier);
        var existing = new User();
        existing.setName("Existing");
        existing.setSurname("Person");
        var course = new Course();
        var application = new Application();
        when(courses.findFirstByNameIgnoreCase("English")).thenReturn(Optional.of(course));
        when(users.findByPhone("+1 202 555 0100")).thenReturn(Optional.of(existing));
        when(users.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(mapper.toModel(existing, course)).thenReturn(application);
        when(applications.save(application)).thenReturn(application);

        service.createWebsiteApplication(new WebsiteApplicationRequest("Different", "+1 202 555 0100", "English"));

        assertEquals("Existing", existing.getName());
        assertEquals("Person", existing.getSurname());
        verify(userMapper, never()).toModel(any());
    }

    @Test void corsWildcardsAreRejected() {
        var properties = new CorsProperties();
        assertThrows(IllegalArgumentException.class, () -> properties.setAllowedOrigins(List.of("*")));
        assertThrows(IllegalArgumentException.class, () -> properties.setAllowedOrigins(List.of("https://*.example.com")));
    }
}
