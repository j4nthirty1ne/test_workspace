package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Collection;
import org.example.restlab_demo.repository.CollectionRepository;
import org.example.restlab_demo.service.CollectionService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CollectionServiceImpl implements CollectionService {
    private final CollectionRepository collectionRepository;
    @org.springframework.beans.factory.annotation.Autowired
    private org.example.restlab_demo.repository.LabRepository labRepository;

    @Override
    public Collection createCollection(Collection collection) {
        // Validate title
        if (collection.getTitle() == null || collection.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Collection title cannot be empty");
        }
        // Validate lab
        if (collection.getLab() == null || collection.getLab().getId() == null || !labRepository.existsById(collection.getLab().getId())) {
            throw new IllegalArgumentException("Collection must reference a valid lab");
        }
            // Always use managed Lab entity
            UUID labId = collection.getLab().getId();
            org.example.restlab_demo.domain.Lab managedLab = labRepository.findById(labId)
                .orElseThrow(() -> new IllegalArgumentException("Lab not found"));
            collection.setLab(managedLab);
        // Set ID and timestamps
        collection.getTitle();
        collection.getDescription();
        collection.getLab();
        collection.setCreatedAt(java.time.LocalDateTime.now());
        collection.setUpdatedAt(java.time.LocalDateTime.now());
        // Set default values
        if (collection.getDescription() == null) {
            collection.setDescription("");
        }
        collection.setDeleted(false);
        // Save and return
        return collectionRepository.save(collection);
    }

    @Override
    public Collection getCollection(UUID id) {
        return collectionRepository.findById(id).orElse(null);
    }

    @Override
    public List<Collection> getAllCollections() {
        return collectionRepository.findAll();
    }

    @Override
    public Collection updateCollection(UUID id, Collection collection) {
        Collection existing = collectionRepository.findById(id).orElse(null);
        if (existing == null) {
            throw new IllegalArgumentException("Collection not found");
        }
        if (collection.getTitle() != null) existing.setTitle(collection.getTitle());
        if (collection.getDescription() != null) existing.setDescription(collection.getDescription());
        if (collection.getLab() != null && collection.getLab().getId() != null && labRepository.existsById(collection.getLab().getId())) {
            existing.setLab(collection.getLab());
        }
        existing.setUpdatedAt(java.time.LocalDateTime.now());
        return collectionRepository.save(existing);
    }

    @Override
    public void deleteCollection(UUID id) {
        collectionRepository.deleteById(id);
    }
}
