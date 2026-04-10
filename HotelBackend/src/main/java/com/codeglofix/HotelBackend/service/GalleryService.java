package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.GalleryImage;
import com.codeglofix.HotelBackend.exception.ResourceNotFoundException;
import com.codeglofix.HotelBackend.repository.GalleryImageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class GalleryService {

    private final GalleryImageRepository galleryRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public List<GalleryImage> getAll() { return galleryRepository.findAll(); }
    public List<GalleryImage> getActive() { return galleryRepository.findByActive(true); }
    public List<GalleryImage> getByCategory(String category) { return galleryRepository.findByCategory(category); }

    public GalleryImage uploadImage(MultipartFile file, String title, String category) throws IOException {
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath);

        GalleryImage image = GalleryImage.builder()
                .url("/uploads/" + filename)
                .title(title)
                .category(category)
                .altText(title)
                .build();

        return galleryRepository.save(image);
    }

    public void delete(Long id) throws IOException {
        GalleryImage image = galleryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Image not found"));
        // Delete file from filesystem
        String filename = image.getUrl().replace("/uploads/", "");
        Path filePath = Paths.get(uploadDir).resolve(filename);
        Files.deleteIfExists(filePath);
        galleryRepository.delete(image);
    }
}
