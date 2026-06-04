package com.pawperfect.pawperfect_backend.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pawperfect.pawperfect_backend.DTO.UserDTO;
import com.pawperfect.pawperfect_backend.Service.UserService;

@RestController
@RequestMapping
public class RoleProtectedController {

    private final UserService userService;

    public RoleProtectedController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/api/users/me")
    public ResponseEntity<UserDTO> me(Authentication authentication) {
        // authentication.getName() contiene il principal risolto da Spring Security
        // (email).
        UserDTO me = userService.getUserProfileByEmail(authentication.getName());
        return ResponseEntity.ok(me);
    }

    @GetMapping("/api/admin/ping")
    public ResponseEntity<Map<String, String>> adminPing() {
        // Endpoint semplice per verificare che il controllo ruolo ADMIN sia attivo.
        return ResponseEntity.ok(Map.of("message", "Accesso ADMIN confermato"));
    }
}
