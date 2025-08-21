package org.example.restlab_demo.dto;

import lombok.Data;
import org.example.restlab_demo.domain.MethodEndpoint;

import java.util.Map;

@Data
public class APIRequestDTO {
    private String title;
    private MethodEndpoint httpMethod;
    private String uri;
    private Map<String, String> headers;
    private Map<String, Object> params;
    private Object body;
}
