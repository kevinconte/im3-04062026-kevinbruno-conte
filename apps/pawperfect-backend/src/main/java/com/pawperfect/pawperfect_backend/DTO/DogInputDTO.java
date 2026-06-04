package com.pawperfect.pawperfect_backend.DTO;

import com.pawperfect.pawperfect_backend.entity.Dog.DogSize;
import com.pawperfect.pawperfect_backend.entity.Dog.DogStatus;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DogInputDTO {

    @NotBlank(message = "Canile obbligatorio")
    @Size(min = 2, max = 200, message = "Il canile deve contenere da 2 a 200 caratteri")
    private String canile;

    @NotBlank(message = "Nome obbligatorio")
    @Size(min = 2, max = 100, message = "Il nome deve contenere da 2 a 100 caratteri")
    private String nome;

    @NotBlank(message = "Razza obbligatoria")
    @Size(min = 2, max = 100, message = "La razza deve contenere da 2 a 100 caratteri")
    private String razza;

    @NotNull(message = "Eta obbligatoria")
    @Min(value = 0, message = "Eta minima 0")
    @Max(value = 30, message = "Eta massima 30")
    private Integer eta;

    @NotNull(message = "Taglia obbligatoria")
    private DogSize taglia;

    @NotBlank(message = "Carattere obbligatorio")
    @Size(min = 10, max = 1000, message = "Carattere tra 10 e 1000 caratteri")
    private String carattere;

    @NotNull(message = "bambiniOk obbligatorio")
    private Boolean bambiniOk;

    @NotNull(message = "animaliOk obbligatorio")
    private Boolean animaliOk;

    @NotNull(message = "esperienzaRequired obbligatorio")
    private Boolean esperienzaRequired;

    @NotNull(message = "hoursNeeded obbligatorio")
    @Min(value = 0, message = "hoursNeeded minimo 0")
    @Max(value = 24, message = "hoursNeeded massimo 24")
    private Integer hoursNeeded;

    @NotNull(message = "Stato obbligatorio")
    private DogStatus stato;
}