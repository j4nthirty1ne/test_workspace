package org.example.restlab_demo.service;

import org.example.restlab_demo.domain.APIRequest;
import java.util.List;

public interface APIRequestService {
    APIRequest createAPIRequest(APIRequest apiRequest);
    APIRequest getAPIRequest(Long id);
    List<APIRequest> getAllAPIRequests();
    APIRequest updateAPIRequest(Long id, APIRequest apiRequest);
    void deleteAPIRequest(Long id);
}
