package com.pawperfect.pawperfect_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pawperfect.pawperfect_backend.DTO.SurveyDTO;
import com.pawperfect.pawperfect_backend.DTO.SurveyInputDTO;
import com.pawperfect.pawperfect_backend.Service.SurveyService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/survey")
public class SurveyController {

    private final SurveyService surveyService;

    public SurveyController(SurveyService surveyService) {
        this.surveyService = surveyService;
    }

    @PostMapping
    public ResponseEntity<SurveyDTO> createSurvey(@Valid @RequestBody SurveyInputDTO surveyInputDTO) {
        SurveyDTO createdSurvey = surveyService.createSurvey(surveyInputDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdSurvey);
    }

    @GetMapping("/results")
    public ResponseEntity<List<SurveyDTO>> getSurveyResults() {
        return ResponseEntity.ok(surveyService.getSurveyResults());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SurveyDTO>> getSurveysByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(surveyService.getSurveysByUser(userId));
    }
}
