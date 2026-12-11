package jamels.dto;

import java.time.OffsetDateTime;

public record ReviewResponse(Long id, String authorName, String authorRole, String message, OffsetDateTime createdAt) { }
