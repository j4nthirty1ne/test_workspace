package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.APIRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface APIRequestRepository extends JpaRepository<APIRequest, UUID> {
    Optional<APIRequest> findById(UUID id);
    // Custom queries if needed
}
