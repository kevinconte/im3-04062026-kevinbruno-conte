package com.pawperfect.pawperfect_backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initAdmin(UserRepositoy userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            String adminEmail = "admin@pawperfect.com";

            if (!userRepository.existsByEmail(adminEmail)) {
                User admin = new User();
                admin.setName("Admin");
                admin.setSurname("PawPerfect");
                admin.setEmail(adminEmail);
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(User.Roles.ADMIN);
                userRepository.save(admin);
                System.out.println(">>> Admin di default creato: " + adminEmail);
            } else {
                System.out.println(">>> Admin di default già presente.");
            }
        };
    }
}
