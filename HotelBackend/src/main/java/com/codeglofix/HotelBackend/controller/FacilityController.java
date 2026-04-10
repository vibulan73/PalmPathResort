package com.codeglofix.HotelBackend.controller;

import com.codeglofix.HotelBackend.dto.ApiResponse;
import com.codeglofix.HotelBackend.entity.Facility;
import com.codeglofix.HotelBackend.service.FacilityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/facilities")
@RequiredArgsConstructor
public class FacilityController {

    private final FacilityService facilityService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Facility>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(facilityService.getAll()));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Facility>>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(ApiResponse.success(facilityService.getByCategory(category)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Facility>> create(@RequestBody Facility facility) {
        return ResponseEntity.ok(ApiResponse.success("Facility created", facilityService.create(facility)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Facility>> update(@PathVariable Long id, @RequestBody Facility facility) {
        return ResponseEntity.ok(ApiResponse.success(facilityService.update(id, facility)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        facilityService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Deleted", null));
    }
}
