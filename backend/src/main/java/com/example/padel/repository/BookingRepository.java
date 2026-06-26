package com.example.padel.repository;

import com.example.padel.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByCourtIdAndBookingDate(Long courtId, LocalDate bookingDate);

    List<Booking> findAllByOrderByBookingDateAscStartTimeAsc();
}
