package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Collection;
import org.example.restlab_demo.domain.Lab;
import org.example.restlab_demo.repository.LabRepository;
import org.example.restlab_demo.service.LabService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LabServiceImpl implements LabService {

    private final LabRepository labRepository;

    @Override
    public List<Lab> getAllLabs() {
        return labRepository.findAll();
    }
    // This method retrieves all labs from the database using the LabRepository.
    public Lab createLab(Lab lab) {
        if (lab.getTitle() == null || lab.getTitle().isEmpty()) {
            throw new IllegalArgumentException("Lab title cannot be empty");
        }
        if (lab.getId() != null && labRepository.existsById(lab.getId())) {
            throw new IllegalArgumentException("Lab with this ID already exists");
        }
        // Auto-generate collection for the lab
        Collection collection = new Collection();
        collection.setLab(lab);
        collection.setTitle(lab.getTitle() + " Collection");
        collection.setDescription("Auto-generated collection for lab " + lab.getTitle());
        collection.setCreatedAt(java.time.LocalDateTime.now());
        collection.setUpdatedAt(java.time.LocalDateTime.now());
        collection.setDeleted(false);
        lab.setCollection(collection);
        lab.setCreatedAt(java.time.LocalDateTime.now());
        lab.setUpdatedAt(java.time.LocalDateTime.now());
        return labRepository.save(lab);
    }


    @Override
    public void deleteLab(Long id) {
        if (id == null || !labRepository.existsById(id)) {
            throw new IllegalArgumentException("Lab with this ID does not exist");
        }
        labRepository.deleteById(id);

    }

    @Override
    public Lab updateLab(Long id, Lab lab) {
    // Implement update logic if needed
    return null;
    }
}