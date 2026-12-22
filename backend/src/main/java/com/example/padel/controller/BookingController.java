package com.example.padel.controller;

import com.example.padel.dto.BookingRequest;
import com.example.padel.model.Booking;
import com.example.padel.service.BookingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<Booking> getMyBookings(Principal principal) {
        return bookingService.getBookingsFor(principal.getName());
    }

    @PostMapping
    public ResponseEntity<Booking> createBooking(@Valid @RequestBody BookingRequest request,
                                                 Principal principal) {
        Booking saved = bookingService.createBooking(request, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id, Principal principal) {
        bookingService.deleteBooking(id, principal.getName());
        return ResponseEntity.noContent().build();
    }
}
