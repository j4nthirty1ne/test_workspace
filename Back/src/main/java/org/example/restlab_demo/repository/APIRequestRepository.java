package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.APIRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface APIRequestRepository extends JpaRepository<APIRequest, Long> {
    // Custom queries if needed
}
