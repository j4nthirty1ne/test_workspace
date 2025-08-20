package org.example.restlab_demo.domain;

import com.vladmihalcea.hibernate.type.json.JsonBinaryType;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.Type;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "labs")
public class Lab {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 255)
    private String title;

    @Column(unique = true, nullable = false)
    private boolean isTeam;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, columnDefinition = "json")
    private Map<String, Objects> environment;

    @Column(nullable = false)
    private LocalDateTime createdAt;
    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @ManyToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private User user;


    @OneToMany(mappedBy = "Lab")
    private List<History> histories;

    @OneToMany(mappedBy = "Lab")
    private List<LabTeamMember> LabTeamMembers;

    @OneToOne(mappedBy = "lab", cascade = CascadeType.ALL)
    private Collection collection;

    public void setCollection(Collection collection) {
        this.collection = collection;
        if (collection != null) {
            collection.setLab(this);
        }
    }

}
