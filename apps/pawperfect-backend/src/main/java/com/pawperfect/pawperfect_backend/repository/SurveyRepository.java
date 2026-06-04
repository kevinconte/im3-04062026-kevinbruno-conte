package com.pawperfect.pawperfect_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pawperfect.pawperfect_backend.entity.Survey;

public interface SurveyRepository extends JpaRepository<Survey, Long> {

    List<Survey> findByUserId(Long userId);
}
