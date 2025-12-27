package com.example.hostelallocation.service;

import com.example.hostelallocation.model.Payment;
import com.example.hostelallocation.repository.PaymentRepository;
import com.example.hostelallocation.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private BookingRepository bookingRepository;
    
    public Payment createPayment(Payment payment) {
        // Set booking from ID if it's not already set
        if (payment.getBooking() != null && payment.getBooking().getBookingId() != null) {
            bookingRepository.findById(payment.getBooking().getBookingId())
                .ifPresent(payment::setBooking);
        }
        return paymentRepository.save(payment);
    }
    
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }
    
    public Optional<Payment> getPaymentById(Long id) {
        return paymentRepository.findById(id);
    }
    
    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}









