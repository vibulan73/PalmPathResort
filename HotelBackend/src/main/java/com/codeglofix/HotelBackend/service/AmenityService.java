package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.Amenity;
import com.codeglofix.HotelBackend.exception.ResourceNotFoundException;
import com.codeglofix.HotelBackend.repository.AmenityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AmenityService {

    private final AmenityRepository amenityRepository;

    public List<Amenity> getAll() { return amenityRepository.findAll(); }
    public List<Amenity> getActive() { return amenityRepository.findByActive(true); }
    public List<Amenity> getByCategory(String category) { return amenityRepository.findByCategory(category); }

    public Amenity create(Amenity amenity) { return amenityRepository.save(amenity); }

    public Amenity update(Long id, Amenity details) {
        Amenity amenity = amenityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Amenity not found"));
        amenity.setName(details.getName());
        amenity.setIcon(details.getIcon());
        amenity.setCategory(details.getCategory());
        amenity.setDescription(details.getDescription());
        return amenityRepository.save(amenity);
    }

    public void delete(Long id) {
        amenityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Amenity not found"));
        amenityRepository.deleteById(id);
    }
}
