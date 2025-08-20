package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.Collection;
import java.util.List;

public interface CollectionService {
    Collection createCollection(Collection collection);
    Collection getCollection(Long id);
    List<Collection> getAllCollections();
    Collection updateCollection(Long id, Collection collection);
    void deleteCollection(Long id);
}
