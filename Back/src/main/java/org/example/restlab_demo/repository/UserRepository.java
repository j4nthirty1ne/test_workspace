package org.example.restlab_demo.repository;

import org.example.restlab_demo.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
// import java.util.UUID;

public interface UserRepository extends JpaRepository<User, java.util.UUID> {
	User findByUsername(String username);
}
