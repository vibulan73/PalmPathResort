package com.codeglofix.HotelBackend.service;

import com.codeglofix.HotelBackend.entity.Room;
import com.codeglofix.HotelBackend.exception.ResourceNotFoundException;
import com.codeglofix.HotelBackend.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    public List<Room> getAvailableRooms(LocalDate checkIn, LocalDate checkOut) {
        return roomRepository.findAvailableRooms(checkIn, checkOut);
    }

    public List<Room> getRoomsByType(Room.RoomType type) {
        return roomRepository.findByType(type);
    }

    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room roomDetails) {
        Room room = getRoomById(id);
        room.setName(roomDetails.getName());
        room.setType(roomDetails.getType());
        room.setPricePerNight(roomDetails.getPricePerNight());
        room.setDescription(roomDetails.getDescription());
        room.setCapacity(roomDetails.getCapacity());
        room.setBedrooms(roomDetails.getBedrooms());
        room.setBathrooms(roomDetails.getBathrooms());
        room.setSizeInSqft(roomDetails.getSizeInSqft());
        room.setAvailable(roomDetails.isAvailable());
        room.setImages(roomDetails.getImages());
        room.setAmenities(roomDetails.getAmenities());
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        Room room = getRoomById(id);
        roomRepository.delete(room);
    }

    public Room toggleAvailability(Long id) {
        Room room = getRoomById(id);
        room.setAvailable(!room.isAvailable());
        return roomRepository.save(room);
    }
}
