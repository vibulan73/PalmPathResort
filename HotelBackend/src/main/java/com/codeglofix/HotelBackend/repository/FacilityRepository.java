package com.codeglofix.HotelBackend.repository;

import com.codeglofix.HotelBackend.entity.Facility;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FacilityRepository extends JpaRepository<Facility, Long> {
    List<Facility> findByCategory(String category);
    List<Facility> findByActive(boolean active);
}
