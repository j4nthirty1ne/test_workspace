package org.example.restlab_demo.controller;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.APIRequest;
import org.example.restlab_demo.service.APIRequestService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/api-requests")
@RequiredArgsConstructor
public class APIRequestController {
    private final APIRequestService apiRequestService;

    @GetMapping("/{id}")
    public APIRequest getAPIRequest(@PathVariable Long id) {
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
    public APIRequest updateAPIRequest(@PathVariable Long id, @RequestBody APIRequest apiRequest) {
        return apiRequestService.updateAPIRequest(id, apiRequest);
    }

    @DeleteMapping("/{id}")
    public void deleteAPIRequest(@PathVariable Long id) {
        apiRequestService.deleteAPIRequest(id);
    }
}
