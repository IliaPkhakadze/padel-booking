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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class BookingServiceTest {

    private static final LocalDate DAY = LocalDate.now().plusDays(7);

    private final BookingRepository bookings = mock(BookingRepository.class);
    private final CourtRepository courts = mock(CourtRepository.class);
    private final UserRepository users = mock(UserRepository.class);
    private final BookingService service = new BookingService(bookings, courts, users);

    private final Court court = new Court("Blue 1", "Mziuri", new BigDecimal("60.00"), "Indoor");
    private final User user = new User("ilia", "ilia@example.com", "hash");

    @BeforeEach
    void setUp() {
        court.setId(1L);
        when(courts.findById(1L)).thenReturn(Optional.of(court));
        when(users.findByUsername("ilia")).thenReturn(Optional.of(user));
        when(bookings.save(any(Booking.class))).thenAnswer(call -> call.getArgument(0));
    }

    @Test
    void savesBookingForTheLoggedInUser() {
        Booking saved = service.createBooking(request(DAY, "18:00", 1), "ilia");

        assertEquals(user, saved.getUser());
    }

    @Test
    void rejectsOverlappingBooking() {
        existing(DAY, "18:00", 2);

        assertThrows(DuplicateBookingException.class,
                () -> service.createBooking(request(DAY, "19:00", 1), "ilia"));
    }

    @Test
    void allowsBookingRightAfterAnother() {
        existing(DAY, "18:00", 1);

        service.createBooking(request(DAY, "19:00", 1), "ilia");

        verify(bookings).save(any(Booking.class));
    }

    @Test
    void rejectsOverlapWhenBookingEndsAtMidnight() {
        existing(DAY, "22:00", 2);

        assertThrows(DuplicateBookingException.class,
                () -> service.createBooking(request(DAY, "22:00", 2), "ilia"));
    }

    @Test
    void rejectsOverlapWithBookingFromTheDayBefore() {
        existing(DAY.minusDays(1), "23:00", 2);

        assertThrows(DuplicateBookingException.class,
                () -> service.createBooking(request(DAY, "00:00", 1), "ilia"));
    }

    @Test
    void rejectsBookingInThePast() {
        assertThrows(InvalidBookingException.class,
                () -> service.createBooking(request(LocalDate.now().minusDays(2), "18:00", 1), "ilia"));
    }

    @Test
    void cannotCancelSomeoneElsesBooking() {
        when(bookings.findByIdAndUserUsername(5L, "ilia")).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.deleteBooking(5L, "ilia"));
        verify(bookings, never()).delete(any(Booking.class));
    }

    private void existing(LocalDate date, String start, int hours) {
        Booking booking = new Booking("Other", "555", date, LocalTime.parse(start), hours,
                court, null, true, "4242");
        when(bookings.findByCourtIdAndBookingDateBetween(1L, DAY.minusDays(1), DAY.plusDays(1)))
                .thenReturn(List.of(booking));
    }

    private BookingRequest request(LocalDate date, String start, int hours) {
        BookingRequest request = new BookingRequest();
        request.setCustomerName("Ilia");
        request.setCustomerContact("555");
        request.setCourtId(1L);
        request.setBookingDate(date);
        request.setStartTime(LocalTime.parse(start));
        request.setDurationHours(hours);
        request.setCardLast4("4242");
        return request;
    }
}
