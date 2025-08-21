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
import java.util.UUID;

@Setter
@Getter
@NoArgsConstructor
@Entity
@Table(name = "endpoints")
public class APIRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(unique = true, nullable = false)
    private String title;

    @Column(name = "http_method", nullable = false)
    @Enumerated(EnumType.STRING)
    private MethodEndpoint httpMethod;

    @Column(nullable = false, length = 300)
    private String uri;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, name = "params", columnDefinition = "jsonb")
    private Map<String, Object> params;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, name = "auths", columnDefinition = "jsonb")
    private Map<String, Object> auths;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, name = "headers", columnDefinition = "jsonb")
    private Map<String, Object> headers;

    @Type(JsonBinaryType.class)
    @Column(nullable = false, name = "body_request", columnDefinition = "jsonb")
    private Map<String, Object> body;

    @Column(nullable = false)
    private LocalDateTime created_at;
    @Column(nullable = false)
    private LocalDateTime updated_at;

    @Column(nullable = false)
    private boolean isDeleted;

    // Relationship
    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "collection_id", nullable = false)
    private Collection collection;

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "folder_id", nullable = false)
    private Folder folder;

    @OneToMany(mappedBy = "apiRequest", cascade = CascadeType.REMOVE)
    private List<History> histories;

}