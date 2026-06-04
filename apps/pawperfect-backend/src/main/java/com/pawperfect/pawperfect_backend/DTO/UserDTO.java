package com.pawperfect.pawperfect_backend.DTO;

//importa enum role da User
import com.pawperfect.pawperfect_backend.entity.User.Roles;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String name;
    private String surname;
    private String email;
    private Roles role;
}
