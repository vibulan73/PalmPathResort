package com.codeglofix.HotelBackend.controller;

import com.codeglofix.HotelBackend.dto.ApiResponse;
import com.codeglofix.HotelBackend.entity.GalleryImage;
import com.codeglofix.HotelBackend.service.GalleryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/gallery")
@RequiredArgsConstructor
public class GalleryController {

    private final GalleryService galleryService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<GalleryImage>>> getAll() {
        return ResponseEntity.ok(ApiResponse.success(galleryService.getActive()));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<GalleryImage>>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(ApiResponse.success(galleryService.getByCategory(category)));
    }

    @PostMapping("/upload")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<GalleryImage>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "title", required = false) String title,
            @RequestParam(value = "category", required = false) String category) throws IOException {
        return ResponseEntity.ok(ApiResponse.success("Image uploaded",
                galleryService.uploadImage(file, title, category)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) throws IOException {
        galleryService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Image deleted", null));
    }
}
