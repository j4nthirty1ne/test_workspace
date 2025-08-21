package org.example.restlab_demo.service.Impl;

import org.example.restlab_demo.domain.User;
import org.example.restlab_demo.repository.UserRepository;
import org.example.restlab_demo.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    private static final Logger logger = LoggerFactory.getLogger(UserServiceImpl.class);
    private final UserRepository userRepository;
    private final org.example.restlab_demo.repository.LabRepository labRepository;

    public UserServiceImpl(UserRepository userRepository, org.example.restlab_demo.repository.LabRepository labRepository) {
        this.userRepository = userRepository;
        this.labRepository = labRepository;
    }

    @Override
    public User register(User user) {
        logger.info("Registering user: {}", user);
        try {

            if (user.getUsername() == null || user.getPassword() == null || user.getEmail() == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Username, password, and email are required");
            }
            user.setCreatedAt(java.time.LocalDateTime.now());
            user.setUpdatedAt(java.time.LocalDateTime.now());
            user.setActive(true);
            user.setDeleted(false);
            user.setUsername(user.getUsername());
            user.setPassword(user.getPassword());
            user.setEmail(user.getEmail());
            User savedUser = userRepository.save(user);
            // Create a default Lab for the new user
            org.example.restlab_demo.domain.Lab lab = new org.example.restlab_demo.domain.Lab();
            lab.setTitle(savedUser.getUsername() + "'s Lab");
            lab.setTeam(false);
            lab.setEnvironment(java.util.Collections.singletonMap("default", "value"));
            lab.setCreatedAt(java.time.LocalDateTime.now());
            lab.setUpdatedAt(java.time.LocalDateTime.now());
            lab.setUser(savedUser);
            labRepository.save(lab);
            logger.info("User registered successfully: {}", savedUser);
            return savedUser;
        } catch (Exception e) {
            logger.error("Error registering user: {}", e.getMessage(), e);
            throw e;
        }
    }

    @Override
    public User login(String username, String password) {
        User user = userRepository.findByUsername(username);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(java.util.UUID id) {
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public User updateUser(java.util.UUID id, User user) {
        User existingUser = userRepository.findById(id).orElse(null);
        if (existingUser == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
        // Update fields (add more as needed)
        if (user.getUsername() != null) existingUser.setUsername(user.getUsername());
        if (user.getEmail() != null) existingUser.setEmail(user.getEmail());
        if (user.getPassword() != null) existingUser.setPassword(user.getPassword());
        existingUser.setUpdatedAt(java.time.LocalDateTime.now());
        return userRepository.save(existingUser);
    }

    @Override
    public void deleteUser(java.util.UUID id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        }
        userRepository.delete(user);
    }
}