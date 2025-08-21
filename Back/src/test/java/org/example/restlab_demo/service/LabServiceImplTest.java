//package org.example.restlab_demo.service;
//
//import org.example.restlab_demo.domain.Lab;
//import org.example.restlab_demo.repository.LabRepository;
//import org.example.restlab_demo.service.Impl.LabServiceImpl;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//import org.mockito.InjectMocks;
//import org.mockito.Mock;
//import org.mockito.MockitoAnnotations;
//
//import static org.junit.jupiter.api.Assertions.*;
//import static org.mockito.Mockito.*;
//
//class LabServiceImplTest {
//    @Mock
//    private LabRepository labRepository;
//
//    @InjectMocks
//    private LabServiceImpl labService;
//
//    @BeforeEach
//    void setUp() {
//        MockitoAnnotations.openMocks(this);
//    }
//
//    @Test
//    void testCreateLabWithValidTitle() {
//        Lab lab = new Lab();
//        lab.setTitle("Test Lab");
//        when(labRepository.save(any(Lab.class))).thenReturn(lab);
//        Lab result = labService.createLab(lab);
//        assertNotNull(result);
//        assertEquals("Test Lab", result.getTitle());
//    }
//
//    @Test
//    void testCreateLabWithEmptyTitleThrowsException() {
//        Lab lab = new Lab();
//        lab.setTitle("");
//        Exception exception = assertThrows(IllegalArgumentException.class, () -> labService.createLab(lab));
//        assertEquals("Lab title cannot be empty", exception.getMessage());
//    }
//}
