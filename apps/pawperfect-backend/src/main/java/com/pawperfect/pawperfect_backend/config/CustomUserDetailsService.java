package com.pawperfect.pawperfect_backend.config;

import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepositoy userRepository;

    public CustomUserDetailsService(UserRepositoy userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // In questo progetto "username" e l'email usata in login basic auth.
        com.pawperfect.pawperfect_backend.entity.User user = userRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("Utente non trovato: " + username));

        // Conversione ruolo DB -> authority Spring Security (formato obbligatorio
        // ROLE_*).
        String authority = "ROLE_" + user.getRole().name();
        // Spring UserDetails deve ricevere: username, password hashata e lista
        // authorities.
        return new User(user.getEmail(), user.getPassword(), List.of(new SimpleGrantedAuthority(authority)));
    }
}
