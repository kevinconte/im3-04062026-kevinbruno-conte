package com.pawperfect.pawperfect_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pawperfect.pawperfect_backend.entity.WelfareCheck;

public interface WelfareCheckRepository extends JpaRepository<WelfareCheck, Long> {

    List<WelfareCheck> findByDog_Id(Long dogId);
}
