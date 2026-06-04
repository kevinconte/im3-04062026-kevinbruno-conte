package com.pawperfect.pawperfect_backend.Service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import java.time.LocalDateTime;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.pawperfect.pawperfect_backend.DTO.SurveyDTO;
import com.pawperfect.pawperfect_backend.DTO.SurveyInputDTO;
import com.pawperfect.pawperfect_backend.entity.Survey;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.repository.SurveyRepository;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@ExtendWith(MockitoExtension.class)
class SurveyServiceTest {

    @Mock
    private SurveyRepository surveyRepository;

    @Mock
    private UserRepositoy userRepository;

    @InjectMocks
    private SurveyService surveyService;

    @Test
    void createSurveyShouldMapAndSaveData() {
        SurveyInputDTO inputDTO = new SurveyInputDTO(1L, LocalDateTime.of(2026, 3, 23, 10, 0));

        User user = new User();
        user.setId(1L);

        Survey savedSurvey = new Survey();
        savedSurvey.setId(5L);
        savedSurvey.setUser(user);
        savedSurvey.setCreatedAt(inputDTO.getCreatedAt());

        when(userRepository.findById(1L)).thenReturn(java.util.Optional.of(user));
        when(surveyRepository.save(any(Survey.class))).thenReturn(savedSurvey);

        SurveyDTO result = surveyService.createSurvey(inputDTO);

        assertNotNull(result);
        assertEquals(5L, result.getId());
        assertEquals(1L, result.getUserId());
        assertEquals(inputDTO.getCreatedAt(), result.getCreatedAt());
    }
}
