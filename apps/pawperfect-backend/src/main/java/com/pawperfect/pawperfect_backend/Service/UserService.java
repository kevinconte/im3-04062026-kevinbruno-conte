package com.pawperfect.pawperfect_backend.Service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.pawperfect.pawperfect_backend.DTO.UserDTO;
import com.pawperfect.pawperfect_backend.DTO.UserInputDTO;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.exception.EmailAlreadyExistsException;
import com.pawperfect.pawperfect_backend.exception.InvalidCredentialsException;
import com.pawperfect.pawperfect_backend.exception.UserNotFoundException;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@Service
public class UserService {

    // Accesso al DB utenti tramite Spring Data JPA.
    private final UserRepositoy userRepository;
    // Encoder usato sia in registrazione (hash) sia in login (match).
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepositoy userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // * Conversioni tra DTO ed Entity.

    // Dati in ingresso (request) -> oggetto persistibile su database.
    private User convertToEntity(UserInputDTO userInputDTO) {
        User user = new User();
        user.setName(userInputDTO.getName());
        user.setSurname(userInputDTO.getSurname());
        user.setEmail(userInputDTO.getEmail());
        user.setPassword(userInputDTO.getPassword());
        // Scelta di business corrente: il client puo scegliere USER o ADMIN in
        // registrazione.
        // Se la policy cambia, questo e il punto dove forzare USER lato server.
        user.setRole(userInputDTO.getRole());
        return user;
    }

    // Entity -> DTO di risposta: non contiene password.
    private UserDTO convertToDTO(User user) {
        UserDTO userDTO = new UserDTO();
        userDTO.setId(user.getId());
        userDTO.setName(user.getName());
        userDTO.setSurname(user.getSurname());
        userDTO.setEmail(user.getEmail());
        userDTO.setRole(user.getRole());
        return userDTO;
    }

    // In questo progetto, lato User esponiamo solo la create (register).

    // Registrazione utente:
    // 1) blocca email duplicate
    // 2) salva password hashata (mai in chiaro)
    // 3) ritorna solo dati sicuri
    public UserDTO createUser(UserInputDTO userInputDTO) {
        if (userRepository.existsByEmail(userInputDTO.getEmail())) {
            throw new EmailAlreadyExistsException("Email gia registrata"); // 1)
        }

        User user = convertToEntity(userInputDTO);
        user.setPassword(passwordEncoder.encode(userInputDTO.getPassword()));
        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }

    // Ricerca utente per email: utile internamente al login.
    // Se non esiste, solleva eccezione di dominio.
    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("Utente non trovato con email: " + email));
    }

    // Login:
    // 1) recupera utente per email
    // 2) confronta password raw con hash salvato
    // 3) se ok ritorna dati utente (senza password)
    public UserDTO authenticate(String email, String rawPassword) {
        User user = findByEmail(email);
        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            throw new InvalidCredentialsException("Credenziali non valide");
        }
        return convertToDTO(user);
    }

    // Profilo utente usato dagli endpoint protetti basati su principal email.
    public UserDTO getUserProfileByEmail(String email) {
        // Riusa findByEmail per centralizzare l'eccezione UserNotFoundException.
        return convertToDTO(findByEmail(email));
    }

}
