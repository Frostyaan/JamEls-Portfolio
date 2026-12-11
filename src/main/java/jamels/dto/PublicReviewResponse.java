package jamels.dto;

import java.time.OffsetDateTime;

/** Public review representation. Contact details are intentionally omitted. */
public record PublicReviewResponse(
        Long id,
        String authorName,
        String message,
        OffsetDateTime createdAt
) {
}
