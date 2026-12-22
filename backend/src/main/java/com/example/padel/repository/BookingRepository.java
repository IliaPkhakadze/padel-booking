package com.example.padel.repository;

import com.example.padel.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByCourtIdAndBookingDateBetween(Long courtId, LocalDate from, LocalDate to);

    List<Booking> findByUserUsernameOrderByBookingDateAscStartTimeAsc(String username);

    Optional<Booking> findByIdAndUserUsername(Long id, String username);
}
