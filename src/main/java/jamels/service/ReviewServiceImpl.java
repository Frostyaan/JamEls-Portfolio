package jamels.service;

import jamels.dto.ReviewRequest;
import jamels.dto.ReviewResponse;
import jamels.dto.PublicReviewResponse;
import jamels.model.Review;
import jamels.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;

@Service
public class ReviewServiceImpl implements ReviewService {
    private final ReviewRepository reviewRepository;

    public ReviewServiceImpl(ReviewRepository reviewRepository) { this.reviewRepository = reviewRepository; }

    @Override
    public List<ReviewResponse> findAll() {
        return reviewRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    }

    @Override
    public List<PublicReviewResponse> findAllPublic() {
        return reviewRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toPublicResponse)
                .toList();
    }

    @Override
    public ReviewResponse create(ReviewRequest request) {
        Review review = new Review();
        review.setAuthorName(request.authorName().trim());
        review.setAuthorRole(request.authorRole() == null ? "" : request.authorRole().trim());
        review.setMessage(request.message().trim());
        review.setCreatedAt(OffsetDateTime.now());
        return toResponse(reviewRepository.save(review));
    }

    @Override
    public void delete(Long id) {
        reviewRepository.deleteById(id);
    }

    private ReviewResponse toResponse(Review review) {
        return new ReviewResponse(review.getId(), review.getAuthorName(), review.getAuthorRole(), review.getMessage(), review.getCreatedAt());
    }

    private PublicReviewResponse toPublicResponse(Review review) {
        return new PublicReviewResponse(review.getId(), review.getAuthorName(), review.getMessage(), review.getCreatedAt());
    }
}
