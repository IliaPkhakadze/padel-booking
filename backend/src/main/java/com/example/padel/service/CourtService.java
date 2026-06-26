package com.example.padel.service;

import com.example.padel.exception.ResourceNotFoundException;
import com.example.padel.model.Court;
import com.example.padel.repository.CourtRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourtService {

    private final CourtRepository courtRepository;

    public CourtService(CourtRepository courtRepository) {
        this.courtRepository = courtRepository;
    }

    public List<Court> getAllCourts() {
        return courtRepository.findAll();
    }

    public Court getCourtById(Long id) {
        return courtRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Court not found with id " + id));
    }

    public Court createCourt(Court court) {
        return courtRepository.save(court);
    }
}
