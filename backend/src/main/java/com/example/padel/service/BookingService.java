package com.example.padel.service;

import com.example.padel.dto.BookingRequest;
import com.example.padel.exception.DuplicateBookingException;
import com.example.padel.exception.ResourceNotFoundException;
import com.example.padel.model.Booking;
import com.example.padel.model.Court;
import com.example.padel.repository.BookingRepository;
import com.example.padel.repository.CourtRepository;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final CourtRepository courtRepository;

    public BookingService(BookingRepository bookingRepository, CourtRepository courtRepository) {
        this.bookingRepository = bookingRepository;
        this.courtRepository = courtRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByBookingDateAscStartTimeAsc();
    }

    public Booking createBooking(BookingRequest request) {
        Court court = courtRepository.findById(request.getCourtId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Court not found with id " + request.getCourtId()));

        ensureNoConflict(request);

        Booking booking = new Booking(
                request.getCustomerName(),
                request.getCustomerContact(),
                request.getBookingDate(),
                request.getStartTime(),
                request.getDurationHours(),
                court,
                true,
                request.getCardLast4()
        );
        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new ResourceNotFoundException("Booking not found with id " + id);
        }
        bookingRepository.deleteById(id);
    }

    private void ensureNoConflict(BookingRequest request) {
        LocalTime newStart = request.getStartTime();
        LocalTime newEnd = newStart.plusHours(request.getDurationHours());

        List<Booking> sameDayBookings = bookingRepository
                .findByCourtIdAndBookingDate(request.getCourtId(), request.getBookingDate());

        for (Booking existing : sameDayBookings) {
            LocalTime existingStart = existing.getStartTime();
            LocalTime existingEnd = existing.getEndTime();

            boolean overlaps = newStart.isBefore(existingEnd) && existingStart.isBefore(newEnd);
            if (overlaps) {
                throw new DuplicateBookingException(
                        "This court is already booked between "
                                + existingStart + " and " + existingEnd
                                + " on " + request.getBookingDate() + ".");
            }
        }
    }
}
