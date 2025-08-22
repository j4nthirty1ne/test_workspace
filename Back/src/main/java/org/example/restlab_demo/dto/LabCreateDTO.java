package org.example.restlab_demo.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.Map;
import java.util.UUID;

@Data
public class LabCreateDTO {
    @NotEmpty(message = "Lab title cannot be empty")
    private String title;

    private boolean isTeam;

    @NotNull(message = "Lab environment cannot be null")
    private Map<String, Object> environment;

    @NotNull(message = "User ID is required")
    private UUID userId;
}
