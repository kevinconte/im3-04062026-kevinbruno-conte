package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DogAdoptInputDTO {

    @NotNull(message = "adoptedByUserId obbligatorio")
    @Positive(message = "adoptedByUserId deve essere positivo")
    private Long adoptedByUserId;

    @PastOrPresent(message = "adoptionDate deve essere nel passato o oggi")
    private LocalDate adoptionDate;
}