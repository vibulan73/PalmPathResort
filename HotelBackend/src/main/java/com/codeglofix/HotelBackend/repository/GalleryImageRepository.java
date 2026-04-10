package com.codeglofix.HotelBackend.repository;

import com.codeglofix.HotelBackend.entity.GalleryImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface GalleryImageRepository extends JpaRepository<GalleryImage, Long> {
    List<GalleryImage> findByActive(boolean active);
    List<GalleryImage> findByCategory(String category);
}
