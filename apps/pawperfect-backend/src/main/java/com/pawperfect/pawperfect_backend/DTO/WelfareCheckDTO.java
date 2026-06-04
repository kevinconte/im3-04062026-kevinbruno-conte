package com.pawperfect.pawperfect_backend.DTO;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WelfareCheckDTO {

    private Long id;
    private Long dogId;
    private Long adminId;
    private LocalDate dataControllo;
    private String note;
    private String esito;
}
