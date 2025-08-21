package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.APIRequest;
import org.example.restlab_demo.repository.APIRequestRepository;
import org.example.restlab_demo.service.APIRequestService;
import org.example.restlab_demo.dto.APIRequestDTO;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class APIRequestServiceImpl implements APIRequestService {
    private final APIRequestRepository apiRequestRepository;
    @org.springframework.beans.factory.annotation.Autowired
    private org.example.restlab_demo.repository.CollectionRepository collectionRepository;
    @org.springframework.beans.factory.annotation.Autowired
    private org.example.restlab_demo.repository.FolderRepository folderRepository;

    @Override
    public APIRequest createAPIRequest(APIRequest apiRequest) {
        // Ensure managed Collection
        if (apiRequest.getCollection() != null && apiRequest.getCollection().getId() != null) {
            var managedCollection = collectionRepository.findById(apiRequest.getCollection().getId())
                .orElseThrow(() -> new IllegalArgumentException("Collection not found"));
            apiRequest.setCollection(managedCollection);
        }
        // Ensure managed Folder
        if (apiRequest.getFolder() != null && apiRequest.getFolder().getId() != null) {
            var managedFolder = folderRepository.findById(apiRequest.getFolder().getId())
                .orElseThrow(() -> new IllegalArgumentException("Folder not found"));
            apiRequest.setFolder(managedFolder);
        }
        // Set timestamps
        apiRequest.setCreated_at(java.time.LocalDateTime.now());
        apiRequest.setUpdated_at(java.time.LocalDateTime.now());
        // Set isDeleted default
    apiRequest.setDeleted(false);
        return apiRequestRepository.save(apiRequest);
    }

    @Override
    public APIRequest getAPIRequest(UUID id) {
        return apiRequestRepository.findById(id).orElse(null);
    }

    @Override
    public List<APIRequest> getAllAPIRequests() {
        return apiRequestRepository.findAll();
    }

    @Override
    public APIRequest updateAPIRequest(UUID id, APIRequest apiRequest) {
        APIRequest existing = apiRequestRepository.findById(id).orElse(null);
        if (existing == null) return null;
        // Update fields
        if (apiRequest.getTitle() != null) existing.setTitle(apiRequest.getTitle());
        if (apiRequest.getHttpMethod() != null) existing.setHttpMethod(apiRequest.getHttpMethod());
        if (apiRequest.getUri() != null) existing.setUri(apiRequest.getUri());
        if (apiRequest.getParams() != null) existing.setParams(apiRequest.getParams());
        if (apiRequest.getAuths() != null) existing.setAuths(apiRequest.getAuths());
        if (apiRequest.getHeaders() != null) existing.setHeaders(apiRequest.getHeaders());
        if (apiRequest.getBody() != null) existing.setBody(apiRequest.getBody());
        existing.setUpdated_at(java.time.LocalDateTime.now());
        // Ensure managed Collection
        if (apiRequest.getCollection() != null && apiRequest.getCollection().getId() != null) {
            var managedCollection = collectionRepository.findById(apiRequest.getCollection().getId())
                .orElseThrow(() -> new IllegalArgumentException("Collection not found"));
            existing.setCollection(managedCollection);
        }
        // Ensure managed Folder
        if (apiRequest.getFolder() != null && apiRequest.getFolder().getId() != null) {
            var managedFolder = folderRepository.findById(apiRequest.getFolder().getId())
                .orElseThrow(() -> new IllegalArgumentException("Folder not found"));
            existing.setFolder(managedFolder);
        }
        return apiRequestRepository.save(existing);
    }

    @Override
    public void deleteAPIRequest(UUID id) {
        apiRequestRepository.deleteById(id);
    }

    public ResponseEntity<String> executeAPIRequest(APIRequestDTO dto) {
        RestTemplate restTemplate = new RestTemplate();
        HttpMethod method = HttpMethod.valueOf(dto.getHttpMethod().name());
        String uri = dto.getUri();

        HttpHeaders headers = new HttpHeaders();
        if (dto.getHeaders() != null) {
            dto.getHeaders().forEach(headers::set);
        }

        Object body = dto.getBody();
        HttpEntity<Object> entity = new HttpEntity<>(body, headers);

        ResponseEntity<String> response = restTemplate.exchange(
            uri,
            method,
            entity,
            String.class
        );
        return response;
    }
}
