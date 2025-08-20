package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Lab;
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
    public Lab createLab(@RequestBody Lab lab) {
        return labService.createLab(lab);
    }
}