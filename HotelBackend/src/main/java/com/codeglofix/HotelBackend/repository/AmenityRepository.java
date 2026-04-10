package com.codeglofix.HotelBackend.repository;

import com.codeglofix.HotelBackend.entity.Amenity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AmenityRepository extends JpaRepository<Amenity, Long> {
    List<Amenity> findByActive(boolean active);
    List<Amenity> findByCategory(String category);
}
