package org.example.restlab_demo.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Setter
@Getter
@NoArgsConstructor
@Entity
@Table(name = "collections")
public class Collection {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;
    @Version
    private Long version;

    @Column(nullable = false, unique = true)
    private String title;

    @NotBlank
    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    private boolean isDeleted;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    // Relationship

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "lab_id", nullable = false)
    private Lab lab;

    @OneToMany(mappedBy = "collection", cascade = CascadeType.ALL)
    private List<Folder> folders;

    @OneToMany(mappedBy = "collection", cascade = CascadeType.ALL)
    private List<APIRequest> APIRequests;

}
