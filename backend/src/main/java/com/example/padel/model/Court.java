package com.example.padel.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "courts")
public class Court {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(name = "price_per_hour", nullable = false)
    private BigDecimal pricePerHour;

    @Column(length = 500)
    private String description;

    public Court() {
    }

    public Court(String name, String location, BigDecimal pricePerHour, String description) {
        this.name = name;
        this.location = location;
        this.pricePerHour = pricePerHour;
        this.description = description;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public BigDecimal getPricePerHour() { return pricePerHour; }
    public void setPricePerHour(BigDecimal pricePerHour) { this.pricePerHour = pricePerHour; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
