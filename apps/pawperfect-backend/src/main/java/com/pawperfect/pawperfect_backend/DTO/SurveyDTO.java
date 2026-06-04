package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SurveyDTO {

    private Long id;
    private Long userId;
    private LocalDateTime createdAt;
}
