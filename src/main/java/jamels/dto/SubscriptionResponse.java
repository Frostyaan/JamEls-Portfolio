package jamels.dto;

import java.time.OffsetDateTime;

public record SubscriptionResponse(
        Long id,
        Long userId,
        Integer courseId,
        OffsetDateTime subscribedAt
) {
}
