package com.pawperfect.pawperfect_backend.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.pawperfect.pawperfect_backend.DTO.SurveyDTO;
import com.pawperfect.pawperfect_backend.DTO.SurveyInputDTO;
import com.pawperfect.pawperfect_backend.entity.Survey;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.exception.UserNotFoundException;
import com.pawperfect.pawperfect_backend.repository.SurveyRepository;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@Service
public class SurveyService {

    private final SurveyRepository surveyRepository;
    private final UserRepositoy userRepository;

    public SurveyService(SurveyRepository surveyRepository, UserRepositoy userRepository) {
        this.surveyRepository = surveyRepository;
        this.userRepository = userRepository;
    }

    private Survey convertToEntity(SurveyInputDTO surveyInputDTO) {
        User user = userRepository.findById(surveyInputDTO.getUserId())
                .orElseThrow(
                        () -> new UserNotFoundException("Utente non trovato con id: " + surveyInputDTO.getUserId()));

        Survey survey = new Survey();
        survey.setUser(user);
        survey.setCreatedAt(surveyInputDTO.getCreatedAt());
        return survey;
    }

    private SurveyDTO convertToDTO(Survey survey) {
        SurveyDTO surveyDTO = new SurveyDTO();
        surveyDTO.setId(survey.getId());
        surveyDTO.setUserId(survey.getUser().getId());
        surveyDTO.setCreatedAt(survey.getCreatedAt());
        return surveyDTO;
    }

    public SurveyDTO createSurvey(SurveyInputDTO surveyInputDTO) {
        Survey survey = convertToEntity(surveyInputDTO);
        Survey savedSurvey = surveyRepository.save(survey);
        return convertToDTO(savedSurvey);
    }

    public List<SurveyDTO> getSurveyResults() {
        return surveyRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<SurveyDTO> getSurveysByUser(Long userId) {
        return surveyRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
}
