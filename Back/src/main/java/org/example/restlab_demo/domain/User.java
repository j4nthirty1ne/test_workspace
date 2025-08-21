package org.example.restlab_demo.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
//    @GeneratedValue
    private UUID id = UUID.randomUUID();

    @Column(unique = true, nullable = false)
    private String username;

    @Column(unique = true, nullable = false, length = 100)
    private String email;

    @Column(nullable = false, length = 100)
    private String password;

//    @Column(nullable = false, length = 100)
    private String firstName;

//    @Column(nullable = false, length = 100)
    private String lastName;

//    @Column(name = "user_type", nullable = false, length = 100)
    private String userType;

//    @Column(nullable = false)
    private LocalDateTime createdAt;

//    @Column(nullable = false)
    private LocalDateTime updatedAt;

//    @Column(nullable = false)
    private boolean isDeleted;

//    @Column(nullable = false)
    private boolean isActive;

    // Relationship
    @OneToMany(mappedBy = "user", fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    private List<Lab> labs;

    @OneToMany(mappedBy = "member", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Invitation> invitations;
}