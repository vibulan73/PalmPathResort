package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.Facility;
import com.codeglofix.HotelBackend.exception.ResourceNotFoundException;
import com.codeglofix.HotelBackend.repository.FacilityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FacilityService {

    private final FacilityRepository facilityRepository;

    public List<Facility> getAll() { return facilityRepository.findAll(); }
    public List<Facility> getByCategory(String category) { return facilityRepository.findByCategory(category); }

    public Facility create(Facility facility) { return facilityRepository.save(facility); }

    public Facility update(Long id, Facility details) {
        Facility facility = facilityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Facility not found"));
        facility.setName(details.getName());
        facility.setCategory(details.getCategory());
        facility.setDescription(details.getDescription());
        facility.setIcon(details.getIcon());
        return facilityRepository.save(facility);
    }

    public void delete(Long id) {
        facilityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Facility not found"));
        facilityRepository.deleteById(id);
    }
}
