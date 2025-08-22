package org.example.restlab_demo.service.Impl;
import java.util.List;
import java.util.UUID;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Collection;
import org.example.restlab_demo.service.CollectionService;
import org.example.restlab_demo.domain.Lab;
import org.example.restlab_demo.repository.LabRepository;
import org.example.restlab_demo.repository.UserRepository;
import org.example.restlab_demo.service.LabService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LabServiceImpl implements LabService {
    @Override
    public List<Lab> getLabsByUserId(UUID userId) {
        return labRepository.findByUser_Id(userId);
    }

    private final LabRepository labRepository;
    private final UserRepository userRepository;
    private final CollectionService collectionService;

    @Override
    public Page<Lab> getAllLabs(Pageable pageable) {
        return labRepository.findAll(pageable);
    }
    // This method retrieves all labs from the database using the LabRepository.
    @Transactional
    public Lab createLab(Lab lab) {
        if (lab.getTitle() == null || lab.getTitle().isEmpty()) {
            throw new IllegalArgumentException("Lab title cannot be empty");
        }
        if (lab.getUser() == null || lab.getUser().getId() == null) {
            throw new IllegalArgumentException("Lab must have a valid user");
        }
        if (lab.getEnvironment() == null || lab.getEnvironment().isEmpty()) {
            throw new IllegalArgumentException("Lab environment cannot be empty");
        }
        // Fetch managed User entity
        var managedUser = userRepository.findById(lab.getUser().getId())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        lab.setUser(managedUser);
        lab.setCreatedAt(java.time.LocalDateTime.now());
        lab.setUpdatedAt(java.time.LocalDateTime.now());
        Lab savedLab = labRepository.save(lab);
        // Use CollectionService to create collection
        Collection collection = new Collection();
        collection.setLab(savedLab);
        collection.setTitle(savedLab.getTitle() + " Collection " + savedLab.getId());
        collection.setDescription("Auto-generated collection for lab " + savedLab.getTitle());
        collectionService.createCollection(collection);
        return savedLab;
    }


    @Override
    public void deleteLab(UUID id) {
    if (id == null || !labRepository.existsById(id)) {
            throw new IllegalArgumentException("Lab with this ID does not exist");
        }
        labRepository.deleteById(id);

    }

    @Override
    public Lab updateLab(UUID id, Lab lab) {
        Lab existingLab = labRepository.findById(id).orElse(null);
        if (existingLab == null) {
            throw new IllegalArgumentException("Lab with this ID does not exist");
        }
        if (lab.getTitle() != null) existingLab.setTitle(lab.getTitle());
        existingLab.setTeam(lab.isTeam());
        if (lab.getEnvironment() != null) existingLab.setEnvironment(lab.getEnvironment());
        existingLab.setUpdatedAt(java.time.LocalDateTime.now());
        return labRepository.save(existingLab);
    }
}