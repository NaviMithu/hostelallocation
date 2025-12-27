package com.example.hostelallocation.service;

import com.example.hostelallocation.model.Booking;
import com.example.hostelallocation.repository.BookingRepository;
import com.example.hostelallocation.repository.RoomRepository;
import com.example.hostelallocation.repository.TenantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private TenantRepository tenantRepository;
    
    public Booking createBooking(Booking booking) {
        // Set room and tenant from IDs if they're not already set
        if (booking.getRoom() != null && booking.getRoom().getRoomId() != null) {
            roomRepository.findById(booking.getRoom().getRoomId())
                .ifPresent(booking::setRoom);
        }
        if (booking.getTenant() != null && booking.getTenant().getTenantId() != null) {
            tenantRepository.findById(booking.getTenant().getTenantId())
                .ifPresent(booking::setTenant);
        }
        return bookingRepository.save(booking);
    }
    
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    public Optional<Booking> getBookingById(Long id) {
        return bookingRepository.findById(id);
    }
    
    public Booking updateBooking(Long id, Booking booking) {
        booking.setBookingId(id);
        if (booking.getRoom() != null && booking.getRoom().getRoomId() != null) {
            roomRepository.findById(booking.getRoom().getRoomId())
                .ifPresent(booking::setRoom);
        }
        if (booking.getTenant() != null && booking.getTenant().getTenantId() != null) {
            tenantRepository.findById(booking.getTenant().getTenantId())
                .ifPresent(booking::setTenant);
        }
        return bookingRepository.save(booking);
    }
    
    public void deleteBooking(Long id) {
        bookingRepository.deleteById(id);
    }
}












