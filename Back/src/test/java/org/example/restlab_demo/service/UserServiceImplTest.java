package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.User;
import org.example.restlab_demo.repository.UserRepository;
import org.example.restlab_demo.service.Impl.UserServiceImpl;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceImplTest {

    @Test
    void testRegister() {
        UserRepository userRepository = mock(UserRepository.class);
        UserServiceImpl userService = new UserServiceImpl(userRepository);

    User user = new User();
    user.setUsername("testuser");
    user.setPassword("password123");
    user.setEmail("testuser@example.com");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        User result = userService.register(user);

        assertNotNull(result.getCreatedAt());
        assertNotNull(result.getUpdatedAt());
        assertTrue(result.isActive());
        assertFalse(result.isDeleted());
        verify(userRepository, times(1)).save(any(User.class));
    }
}
