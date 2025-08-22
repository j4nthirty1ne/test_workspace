package org.example.restlab_demo.repository;
import java.util.List;
import java.util.UUID;

import org.example.restlab_demo.domain.Lab;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabRepository extends JpaRepository<Lab, java.util.UUID> {
	// Find labs by userId
	List<Lab> findByUser_Id(UUID userId);
}
