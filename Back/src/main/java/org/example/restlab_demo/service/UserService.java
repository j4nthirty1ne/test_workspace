package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.User;
import java.util.List;
import java.util.UUID;

public interface UserService {
    User register(User user);

    User login(String username, String password);

    List<User> getAllUsers();

    User getUserById(UUID id);
    User updateUser(UUID id, User user);
    void deleteUser(UUID id);
}
