package com.example.padel.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_name", nullable = false)
    private String customerName;

    @Column(name = "customer_contact", nullable = false)
    private String customerContact;

    @Column(name = "booking_date", nullable = false)
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate bookingDate;

    @Column(name = "start_time", nullable = false)
    @JsonFormat(pattern = "HH:mm")
    private LocalTime startTime;

    @Column(name = "duration_hours", nullable = false)
    private Integer durationHours;

    @Column(name = "paid", nullable = false)
    private boolean paid = false;

    @Column(name = "card_last4", length = 4)
    private String cardLast4;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "court_id", nullable = false)
    private Court court;

    // Nullable so that bookings created before this column existed still load.
    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    public Booking() {
    }

    public Booking(String customerName, String customerContact, LocalDate bookingDate,
                   LocalTime startTime, Integer durationHours, Court court, User user,
                   boolean paid, String cardLast4) {
        this.customerName = customerName;
        this.customerContact = customerContact;
        this.bookingDate = bookingDate;
        this.startTime = startTime;
        this.durationHours = durationHours;
        this.court = court;
        this.user = user;
        this.paid = paid;
        this.cardLast4 = cardLast4;
    }

    @Transient
    public LocalTime getEndTime() {
        return startTime.plusHours(durationHours);
    }

    // Date and time together, so bookings that run past midnight compare correctly.
    @JsonIgnore
    @Transient
    public LocalDateTime getStartDateTime() {
        return LocalDateTime.of(bookingDate, startTime);
    }

    @JsonIgnore
    @Transient
    public LocalDateTime getEndDateTime() {
        return getStartDateTime().plusHours(durationHours);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getCustomerContact() { return customerContact; }
    public void setCustomerContact(String customerContact) { this.customerContact = customerContact; }
    public LocalDate getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDate bookingDate) { this.bookingDate = bookingDate; }
    public LocalTime getStartTime() { return startTime; }
    public void setStartTime(LocalTime startTime) { this.startTime = startTime; }
    public Integer getDurationHours() { return durationHours; }
    public void setDurationHours(Integer durationHours) { this.durationHours = durationHours; }
    public boolean isPaid() { return paid; }
    public void setPaid(boolean paid) { this.paid = paid; }
    public String getCardLast4() { return cardLast4; }
    public void setCardLast4(String cardLast4) { this.cardLast4 = cardLast4; }
    public Court getCourt() { return court; }
    public void setCourt(Court court) { this.court = court; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
