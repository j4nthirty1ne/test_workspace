package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.APIRequest;
import java.util.List;
import java.util.UUID;

public interface APIRequestService {
    APIRequest createAPIRequest(APIRequest apiRequest);

    APIRequest getAPIRequest(UUID id);

    List<APIRequest> getAllAPIRequests();

    APIRequest updateAPIRequest(UUID id, APIRequest apiRequest);

    void deleteAPIRequest(UUID id);
}
