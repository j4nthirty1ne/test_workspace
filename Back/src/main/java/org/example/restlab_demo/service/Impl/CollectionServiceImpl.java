package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.Collection;
import org.example.restlab_demo.repository.CollectionRepository;
import org.example.restlab_demo.service.CollectionService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CollectionServiceImpl implements CollectionService {
    private final CollectionRepository collectionRepository;

    @Override
    public Collection createCollection(Collection collection) {
        return collectionRepository.save(collection);
    }

    @Override
    public Collection getCollection(Long id) {
        return collectionRepository.findById(id).orElse(null);
    }

    @Override
    public List<Collection> getAllCollections() {
        return collectionRepository.findAll();
    }

    @Override
    public Collection updateCollection(Long id, Collection collection) {
        Collection existing = collectionRepository.findById(id).orElse(null);
        if (existing == null) return null;
        collection.setId(id);
        return collectionRepository.save(collection);
    }

    @Override
    public void deleteCollection(Long id) {
        collectionRepository.deleteById(id);
    }
}
