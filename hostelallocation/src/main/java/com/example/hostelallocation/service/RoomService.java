package com.example.hostelallocation.service;

import com.example.hostelallocation.model.Room;
import com.example.hostelallocation.repository.BookingRepository;
import com.example.hostelallocation.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RoomService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private BookingRepository bookingRepository;
    
    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }
    
    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }
    
    public Optional<Room> getRoomById(Long id) {
        return roomRepository.findById(id);
    }
    
    public Room updateRoom(Long id, Room room) {
        room.setRoomId(id);
        return roomRepository.save(room);
    }
    
    public void deleteRoom(Long id) {
        // Check if room has bookings
        boolean hasBookings = bookingRepository.findAll().stream()
            .anyMatch(booking -> booking.getRoom().getRoomId().equals(id));
        
        if (hasBookings) {
            throw new IllegalStateException("Cannot delete room: Room has associated bookings. Please delete bookings first.");
        }
        
        try {
            roomRepository.deleteById(id);
        } catch (DataIntegrityViolationException e) {
            throw new IllegalStateException("Cannot delete room: Room is referenced by other records.", e);
        }
    }
}








