package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDate;

import com.pawperfect.pawperfect_backend.entity.Dog.DogSize;
import com.pawperfect.pawperfect_backend.entity.Dog.DogStatus;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DogDTO {
    private Long id;
    private String canile;
    private String nome;
    private String razza;
    private Integer eta;
    private DogSize taglia;
    private String carattere;
    private Boolean bambiniOk;
    private Boolean animaliOk;
    private Boolean esperienzaRequired;
    private Integer hoursNeeded;
    private DogStatus stato;
    private Long adoptedByUserId;
    private LocalDate adoptionDate;
    private String imageUrl;
}