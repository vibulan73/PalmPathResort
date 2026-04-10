package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.Review;
import com.codeglofix.HotelBackend.entity.User;
import com.codeglofix.HotelBackend.exception.ResourceNotFoundException;
import com.codeglofix.HotelBackend.repository.ReviewRepository;
import com.codeglofix.HotelBackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    public List<Review> getApprovedReviews() { return reviewRepository.findByApproved(true); }
    public List<Review> getAllReviews() { return reviewRepository.findAll(); }

    public Review createReview(String userEmail, Integer rating, String comment) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Review review = Review.builder()
                .user(user)
                .rating(rating)
                .comment(comment)
                .approved(false)
                .build();

        return reviewRepository.save(review);
    }

    public Review approveReview(Long id) {
        Review review = reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
        review.setApproved(true);
        return reviewRepository.save(review);
    }

    public void deleteReview(Long id) {
        reviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));
        reviewRepository.deleteById(id);
    }
}
