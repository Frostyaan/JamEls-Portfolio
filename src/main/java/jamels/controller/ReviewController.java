package jamels.controller;

import jakarta.validation.Valid;
import jamels.dto.ReviewRequest;
import jamels.dto.ReviewResponse;
import jamels.dto.PublicReviewResponse;
import jamels.service.ReviewService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ReviewController {
    private final ReviewService reviewService;
    public ReviewController(ReviewService reviewService) { this.reviewService = reviewService; }

    @GetMapping("/api/reviews")
    public List<PublicReviewResponse> getReviews() { return reviewService.findAllPublic(); }

    @GetMapping("/api/admin/reviews")
    public List<ReviewResponse> getAdminReviews() { return reviewService.findAll(); }

    @PostMapping("/api/reviews")
    public PublicReviewResponse postReview(@Valid @RequestBody ReviewRequest request) {
        ReviewResponse review = reviewService.create(request);
        return new PublicReviewResponse(review.id(), review.authorName(), review.message(), review.createdAt());
    }

    @DeleteMapping("/api/reviews/{id}")
    public void deleteReview(@PathVariable Long id) { reviewService.delete(id); }
}
