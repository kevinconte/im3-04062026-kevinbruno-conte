package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WelfareCheckInputDTO {

    @NotNull(message = "Dog id is required")
    private Long dogId;

    @NotNull(message = "Admin id is required")
    private Long adminId;

    @NotNull(message = "Data controllo is required")
    private LocalDate dataControllo;

    @NotBlank(message = "Note is required")
    private String note;

    @NotBlank(message = "Esito is required")
    private String esito;
}
