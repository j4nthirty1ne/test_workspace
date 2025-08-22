package org.example.restlab_demo.controller;
import java.util.List;
import java.util.UUID;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Lab;
import org.example.restlab_demo.dto.LabDTO;
import org.example.restlab_demo.dto.LabCreateDTO;
import jakarta.validation.Valid;
import org.example.restlab_demo.service.LabService;
import org.springframework.web.bind.annotation.*;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/v1/labs")
@RequiredArgsConstructor
public class LabController {
    // Get labs by userId
    @GetMapping("/user/{userId}")
    public List<Lab> getLabsByUser(@PathVariable UUID userId) {
        return labService.getLabsByUserId(userId);
    }
    private final LabService labService;

    // handles requests related to labs, allowing clients to retrieve all labs and create new
    @GetMapping
    public Page<Lab> getLabs(Pageable pageable) {
        return labService.getAllLabs(pageable);
    }

    // handles the creation of a new lab
    @PostMapping
    public LabDTO createLab(@Valid @RequestBody LabCreateDTO labCreateDTO) {
        Lab lab = new Lab();
        lab.setTitle(labCreateDTO.getTitle());
        lab.setTeam(labCreateDTO.isTeam());
        lab.setEnvironment(labCreateDTO.getEnvironment());
        // Set user with only ID for service to fetch managed entity
        var user = new org.example.restlab_demo.domain.User();
        user.setId(labCreateDTO.getUserId());
        lab.setUser(user);
        Lab savedLab = labService.createLab(lab);
        LabDTO dto = new LabDTO();
        dto.setId(savedLab.getId());
        dto.setTitle(savedLab.getTitle());
        dto.setTeam(savedLab.isTeam());
        dto.setEnvironment(savedLab.getEnvironment());
        return dto;
    }

    // Delete a lab by ID
    @DeleteMapping("/{id}")
    public void deleteLab(@PathVariable java.util.UUID id) {
        labService.deleteLab(id);
    }

    // Update a lab by ID
    @PutMapping("/{id}")
    public LabDTO updateLab(@PathVariable java.util.UUID id, @RequestBody Lab lab) {
        Lab updatedLab = labService.updateLab(id, lab);
        LabDTO dto = new LabDTO();
        dto.setId(updatedLab.getId());
        dto.setTitle(updatedLab.getTitle());
        dto.setTeam(updatedLab.isTeam());
        dto.setEnvironment(updatedLab.getEnvironment());
        return dto;
    }
}