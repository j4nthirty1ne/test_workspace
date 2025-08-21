// ...existing code...
package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.APIRequest;
import org.example.restlab_demo.dto.APIRequestDTO;
import org.example.restlab_demo.service.APIRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/api-requests")
@RequiredArgsConstructor
public class APIRequestController {
    @PostMapping("/test-create")
    public APIRequest testCreateAPIRequest(@RequestBody APIRequestDTO dto) {
        APIRequest apiRequest = new APIRequest();
        apiRequest.setTitle(dto.getTitle());
        apiRequest.setHttpMethod(dto.getHttpMethod());
        apiRequest.setUri(dto.getUri());
        apiRequest.setParams(dto.getParams());
        // You may need to set headers and body if your entity supports it
        return apiRequestService.createAPIRequest(apiRequest);
    }
    
    private final APIRequestService apiRequestService;

    @GetMapping("/{id}")
    public APIRequest getAPIRequest(@PathVariable UUID id) {
        return apiRequestService.getAPIRequest(id);
    }

    @GetMapping
    public List<APIRequest> getAllAPIRequests() {
        return apiRequestService.getAllAPIRequests();
    }

    @PostMapping
    public APIRequest createAPIRequest(@RequestBody APIRequest apiRequest) {
        return apiRequestService.createAPIRequest(apiRequest);
    }

    @PutMapping("/{id}")
    public APIRequest updateAPIRequest(@PathVariable UUID id, @RequestBody APIRequest apiRequest) {
        return apiRequestService.updateAPIRequest(id, apiRequest);
    }

    @DeleteMapping("/{id}")
    public void deleteAPIRequest(@PathVariable UUID id) {
        apiRequestService.deleteAPIRequest(id);
    }

    @PostMapping("/execute")
    public ResponseEntity<String> executeAPIRequest(@RequestBody APIRequestDTO dto) {
        // Call the service method to execute the API request
        return ((org.example.restlab_demo.service.Impl.APIRequestServiceImpl) apiRequestService).executeAPIRequest(dto);
    }
}
