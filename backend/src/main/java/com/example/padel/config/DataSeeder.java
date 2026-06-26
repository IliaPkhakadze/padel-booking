package com.example.padel.config;

import com.example.padel.model.Court;
import com.example.padel.repository.CourtRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CourtRepository courtRepository;

    public DataSeeder(CourtRepository courtRepository) {
        this.courtRepository = courtRepository;
    }

    @Override
    public void run(String... args) {
        if (courtRepository.count() > 0) {
            return;
        }

        String location = "Mziuri, Tbilisi";
        List<Court> courts = new ArrayList<>();

        for (int i = 1; i <= 4; i++) {
            courts.add(new Court(
                    "Blue " + i,
                    location,
                    new BigDecimal("60.00"),
                    "Indoor court with glass walls and night lighting."));
        }
        for (int i = 1; i <= 4; i++) {
            courts.add(new Court(
                    "Red " + i,
                    location,
                    new BigDecimal("50.00"),
                    "Open-air court surrounded by greenery."));
        }

        courtRepository.saveAll(courts);
    }
}
