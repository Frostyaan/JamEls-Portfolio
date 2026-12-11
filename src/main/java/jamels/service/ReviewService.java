package jamels.service;

import jamels.dto.ReviewRequest;
import jamels.dto.ReviewResponse;
import jamels.dto.PublicReviewResponse;

import java.util.List;

public interface ReviewService {
    List<ReviewResponse> findAll();
    List<PublicReviewResponse> findAllPublic();
    ReviewResponse create(ReviewRequest request);

    void delete(Long id);
}
