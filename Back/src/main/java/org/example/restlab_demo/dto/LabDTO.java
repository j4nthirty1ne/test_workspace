package org.example.restlab_demo.dto;

import lombok.Data;

import java.util.Map;
import java.util.UUID;

@Data
public class LabDTO {
    private UUID id;
    private String title;
    private boolean isTeam;
    private Map<String, Object> environment;

}