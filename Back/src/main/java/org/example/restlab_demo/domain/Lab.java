package org.example.restlab_demo.domain;

import com.vladmihalcea.hibernate.type.json.JsonBinaryType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.Type;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
// import java.util.Objects;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "labs")
public class Lab {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false)
    private boolean isTeam;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, columnDefinition = "json")
    private Map<String, Object> environment;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private User user;

    @OneToMany(mappedBy = "labs")
    private List<History> histories;

    @OneToMany(mappedBy = "lab")
    private List<LabTeamMember> LabTeamMembers;

    @OneToMany(mappedBy = "lab", cascade = CascadeType.ALL)
    private List<Collection> collections;

    public void addCollection(Collection collection) {
        if (collections == null) {
            collections = new ArrayList<>();
        }
        collections.add(collection);
        collection.setLab(this);
    }

}