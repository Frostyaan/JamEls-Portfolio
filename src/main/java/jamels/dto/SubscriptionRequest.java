package jamels.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record SubscriptionRequest(
        @NotNull(message = "{validation.subscription.user-id.required}")
        @Positive(message = "{validation.subscription.user-id.positive}")
        Long userId,
        @NotNull(message = "{validation.subscription.course-id.required}")
        @Positive(message = "{validation.subscription.course-id.positive}")
        Integer courseId
) {
}
