package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.Collection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CollectionRepository extends JpaRepository<Collection, Long> {
    // You can add custom queries here if needed
}
