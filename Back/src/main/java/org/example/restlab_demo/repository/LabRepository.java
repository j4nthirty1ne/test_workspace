package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.Lab;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabRepository extends JpaRepository<Lab, java.util.UUID> {
}
