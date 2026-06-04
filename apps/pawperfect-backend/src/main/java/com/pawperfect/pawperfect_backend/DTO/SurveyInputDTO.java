package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDateTime;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SurveyInputDTO {

    @NotNull(message = "User id is required")
    private Long userId;

    @NotNull(message = "Created at is required")
    private LocalDateTime createdAt;
}
