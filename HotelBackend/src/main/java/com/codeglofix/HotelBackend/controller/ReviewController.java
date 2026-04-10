package com.codeglofix.HotelBackend.controller;

import com.codeglofix.HotelBackend.dto.ApiResponse;
import com.codeglofix.HotelBackend.entity.Review;
import com.codeglofix.HotelBackend.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Review>>> getApprovedReviews() {
        return ResponseEntity.ok(ApiResponse.success(reviewService.getApprovedReviews()));
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Review>>> getAllReviews() {
        return ResponseEntity.ok(ApiResponse.success(reviewService.getAllReviews()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Review>> createReview(
            Authentication auth,
            @RequestBody Map<String, Object> body) {
        Integer rating = (Integer) body.get("rating");
        String comment = (String) body.get("comment");
        return ResponseEntity.ok(ApiResponse.success("Review submitted",
                reviewService.createReview(auth.getName(), rating, comment)));
    }

    @PatchMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Review>> approve(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(reviewService.approveReview(id)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return ResponseEntity.ok(ApiResponse.success("Review deleted", null));
    }
}
