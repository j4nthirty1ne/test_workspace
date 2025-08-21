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
@Table(name = "lab_team_members")
public class LabTeamMember {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "lab_id", nullable = false)
    private Lab lab;

    @OneToMany(cascade = CascadeType.ALL)
    @JoinColumn(name = "invite_id", nullable = false)
    private List<Invitation> invitations;

    @Column(name = "member_role", nullable = false)
    @Enumerated(EnumType.STRING)
    private LabTeamRole userRole;

    @Column(nullable = false)
    private LocalDateTime jointedAt;

    @Column(nullable = false)
    private LocalDateTime createdAt;
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    @Column(nullable = false)
    private boolean isDeleted;

}