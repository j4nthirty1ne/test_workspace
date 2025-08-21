package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Lab;
import org.example.restlab_demo.dto.LabDTO;
import org.example.restlab_demo.service.LabService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/v1/labs")
@RequiredArgsConstructor
public class LabController {
    private final LabService labService;

    // handles requests related to labs, allowing clients to retrieve all labs and create new
    @GetMapping
    public List<Lab> getLabs() {
        return labService.getAllLabs();
    }

    // handles the creation of a new lab
    @PostMapping
    public LabDTO createLab(@RequestBody Lab lab) {
        Lab savedLab = labService.createLab(lab);
        org.example.restlab_demo.dto.LabDTO dto = new LabDTO();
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