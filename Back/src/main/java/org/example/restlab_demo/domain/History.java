package org.example.restlab_demo.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@Entity
@Table(name = "histories")
public class History {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Relationship
    @ManyToOne
    @JoinColumn(name = "workspace_id", nullable = false)
    private Lab labs;

    @ManyToOne
    @JoinColumn(name = "api_request_id", nullable = false)
    private APIRequest apiRequest;

}
