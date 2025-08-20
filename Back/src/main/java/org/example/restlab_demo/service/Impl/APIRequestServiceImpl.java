package org.example.restlab_demo.service.Impl;

import lombok.RequiredArgsConstructor;
import org.example.restlab_demo.domain.APIRequest;
import org.example.restlab_demo.repository.APIRequestRepository;
import org.example.restlab_demo.service.APIRequestService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class APIRequestServiceImpl implements APIRequestService {
    private final APIRequestRepository apiRequestRepository;

    @Override
    public APIRequest createAPIRequest(APIRequest apiRequest) {
        return apiRequestRepository.save(apiRequest);
    }

    @Override
    public APIRequest getAPIRequest(Long id) {
        return apiRequestRepository.findById(id).orElse(null);
    }

    @Override
    public List<APIRequest> getAllAPIRequests() {
        return apiRequestRepository.findAll();
    }

    @Override
    public APIRequest updateAPIRequest(Long id, APIRequest apiRequest) {
        APIRequest existing = apiRequestRepository.findById(id).orElse(null);
        if (existing == null) return null;
        apiRequest.setId(id);
        return apiRequestRepository.save(apiRequest);
    }

    @Override
    public void deleteAPIRequest(Long id) {
        apiRequestRepository.deleteById(id);
    }
}
