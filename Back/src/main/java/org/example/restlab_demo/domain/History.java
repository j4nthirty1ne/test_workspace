package org.example.restlab_demo.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Setter
@Getter
@NoArgsConstructor
@Entity
@Table(name = "histories")
public class History {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    // Relationship
    @ManyToOne
    @JoinColumn(name = "workspace_id", nullable = false)
    private Lab labs;

    @ManyToOne
    @JoinColumn(name = "api_request_id", nullable = false)
    private APIRequest apiRequest;

}
