package com.codeglofix.HotelBackend.controller;

import com.codeglofix.HotelBackend.dto.ApiResponse;
import com.codeglofix.HotelBackend.entity.Amenity;
import com.codeglofix.HotelBackend.service.AmenityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/amenities")
@RequiredArgsConstructor
public class AmenityController {

    private final AmenityService amenityService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Amenity>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(amenityService.getActive()));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Amenity>>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(ApiResponse.success(amenityService.getByCategory(category)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Amenity>> create(@RequestBody Amenity amenity) {
        return ResponseEntity.ok(ApiResponse.success("Amenity created", amenityService.create(amenity)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Amenity>> update(@PathVariable Long id, @RequestBody Amenity amenity) {
        return ResponseEntity.ok(ApiResponse.success(amenityService.update(id, amenity)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        amenityService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Deleted", null));
    }
}
