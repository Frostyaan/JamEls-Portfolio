package jamels.mapper;

import jamels.dto.SubscriptionResponse;
import jamels.model.Course;
import jamels.model.Subscription;
import jamels.model.User;
import org.springframework.stereotype.Component;

import java.time.OffsetDateTime;

@Component
public class SubscriptionMapper {

    public Subscription toModel(User user, Course course) {
        Subscription subscription = new Subscription();
        subscription.setUser(user);
        subscription.setCourse(course);
        subscription.setSubscribedAt(OffsetDateTime.now());
        return subscription;
    }

    public SubscriptionResponse toResponse(Subscription subscription) {
        return new SubscriptionResponse(
                subscription.getId(),
                subscription.getUser().getId(),
                subscription.getCourse().getId(),
                subscription.getSubscribedAt()
        );
    }
}
