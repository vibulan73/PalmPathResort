package com.codeglofix.HotelBackend.controller;

import com.codeglofix.HotelBackend.dto.ApiResponse;
import com.codeglofix.HotelBackend.dto.BookingRequest;
import com.codeglofix.HotelBackend.entity.Booking;
import com.codeglofix.HotelBackend.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> createBooking(
            Authentication auth,
            @Valid @RequestBody BookingRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Booking created",
                bookingService.createBooking(auth.getName(), request)));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<Booking>>> getMyBookings(Authentication auth) {
        return ResponseEntity.ok(ApiResponse.success(bookingService.getUserBookings(auth.getName())));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Booking>>> getAllBookings() {
        return ResponseEntity.ok(ApiResponse.success(bookingService.getAllBookings()));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Booking>> updateStatus(
            @PathVariable Long id,
            @RequestParam Booking.BookingStatus status) {
        return ResponseEntity.ok(ApiResponse.success(bookingService.updateStatus(id, status)));
    }

    @DeleteMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<Void>> cancelBooking(@PathVariable Long id, Authentication auth) {
        bookingService.cancelBooking(id, auth.getName());
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled", null));
    }
}
