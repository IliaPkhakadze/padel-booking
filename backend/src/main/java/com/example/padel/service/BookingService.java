package com.example.padel.service;

import com.example.padel.dto.BookingRequest;
import com.example.padel.exception.DuplicateBookingException;
import com.example.padel.exception.InvalidBookingException;
import com.example.padel.exception.ResourceNotFoundException;
import com.example.padel.model.Booking;
import com.example.padel.model.Court;
import com.example.padel.model.User;
import com.example.padel.repository.BookingRepository;
import com.example.padel.repository.CourtRepository;
import com.example.padel.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;

@Service
public class BookingService {

    private static final ZoneId COURT_TIME_ZONE = ZoneId.of("Asia/Tbilisi");

    private final BookingRepository bookingRepository;
    private final CourtRepository courtRepository;
    private final UserRepository userRepository;

    public BookingService(BookingRepository bookingRepository,
                          CourtRepository courtRepository,
                          UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.courtRepository = courtRepository;
        this.userRepository = userRepository;
    }

    public List<Booking> getBookingsFor(String username) {
        return bookingRepository.findByUserUsernameOrderByBookingDateAscStartTimeAsc(username);
    }

    public Booking createBooking(BookingRequest request, String username) {
        Court court = courtRepository.findById(request.getCourtId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Court not found with id " + request.getCourtId()));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        Booking booking = new Booking(
                request.getCustomerName(),
                request.getCustomerContact(),
                request.getBookingDate(),
                request.getStartTime(),
                request.getDurationHours(),
                court,
                user,
                true,
                request.getCardLast4()
        );

        ensureNotInPast(booking);
        ensureNoConflict(booking);

        return bookingRepository.save(booking);
    }

    /** Users can cancel only their own bookings; for anyone else's, the booking is "not found". */
    public void deleteBooking(Long id, String username) {
        Booking booking = bookingRepository.findByIdAndUserUsername(id, username)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found with id " + id));
        bookingRepository.delete(booking);
    }

    private void ensureNotInPast(Booking booking) {
        if (booking.getStartDateTime().isBefore(LocalDateTime.now(COURT_TIME_ZONE))) {
            throw new InvalidBookingException("A booking cannot start in the past.");
        }
    }

    private void ensureNoConflict(Booking booking) {
        // Bookings can run past midnight, so the days before and after matter too.
        LocalDate date = booking.getBookingDate();
        List<Booking> nearbyBookings = bookingRepository.findByCourtIdAndBookingDateBetween(
                booking.getCourt().getId(), date.minusDays(1), date.plusDays(1));

        for (Booking existing : nearbyBookings) {
            boolean overlaps = booking.getStartDateTime().isBefore(existing.getEndDateTime())
                    && existing.getStartDateTime().isBefore(booking.getEndDateTime());
            if (overlaps) {
                throw new DuplicateBookingException(
                        "This court is already booked between "
                                + existing.getStartTime() + " and " + existing.getEndTime()
                                + " on " + existing.getBookingDate() + ".");
            }
        }
    }
}
