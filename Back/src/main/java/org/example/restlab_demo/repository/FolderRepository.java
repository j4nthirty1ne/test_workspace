package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.Folder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FolderRepository extends JpaRepository<Folder, Long> {
    // Custom queries if needed
}
