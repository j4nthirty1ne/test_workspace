package org.example.restlab_demo.service;
import java.util.List;
import java.util.UUID;

import org.example.restlab_demo.domain.Lab;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public interface LabService {
    // Retrieves labs by userId
    List<Lab> getLabsByUserId(UUID userId);

    // Retrieves all labs
    Page<Lab> getAllLabs(Pageable pageable);

    // Creates a new lab
    Lab createLab(Lab lab);

    // Deletes a lab by its ID
    void deleteLab(UUID id);

    // Updates lab by its ID
    Lab updateLab(UUID id, Lab lab);

}
