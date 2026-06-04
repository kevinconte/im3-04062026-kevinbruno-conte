package com.pawperfect.pawperfect_backend.DTO;

import com.pawperfect.pawperfect_backend.entity.User.Roles;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInputDTO {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Surname is required")
    private String surname;

    @Email(message = "Formato email non valido")
    private String email;

    @NotBlank(message = "Password obbligatoria")
    @Size(min = 16, max = 100, message = "La password deve essere tra 16 e 100 caratteri")
    @Pattern(regexp = "^(?=(?:.*\\d){2,})(?=.*[A-Z]).*$", message = "La password deve contenere almeno 1 lettera maiuscola e almeno 2 numeri")
    private String password;

    @NotNull(message = "Role is required")
    private Roles role;
}
