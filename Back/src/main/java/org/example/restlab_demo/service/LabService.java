package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.Lab;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public interface LabService {

    // Retrieves all labs
    List<Lab> getAllLabs();

    // Creates a new lab
    Lab createLab(Lab lab);

    // Deletes a lab by its ID
    void deleteLab(UUID id);

    // Updates lab by its ID
    Lab updateLab(UUID id, Lab lab);

}
