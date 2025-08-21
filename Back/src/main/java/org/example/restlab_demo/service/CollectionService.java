package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.Collection;
import java.util.List;
import java.util.UUID;

public interface CollectionService {
    Collection createCollection(Collection collection);

    Collection getCollection(UUID id);

    List<Collection> getAllCollections();

    Collection updateCollection(UUID id, Collection collection);

    void deleteCollection(UUID id);
}
