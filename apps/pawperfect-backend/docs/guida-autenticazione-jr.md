# Guida JR: User, Register/Login, Ruoli (PawPerfect Backend)

Questa guida spiega come rifare il sistema visto nel progetto, partendo da zero ma con riferimento al codice gia presente.

Obiettivo:

- capire la base dati utente (entity + DTO + repository)
- integrare register/login in modo sicuro
- capire come completare il sistema ruoli (al momento solo parzialmente implementato)

---

## Mappa rapida dei file attuali

- `src/main/java/com/pawperfect/pawperfect_backend/entity/User.java`
- `src/main/java/com/pawperfect/pawperfect_backend/DTO/UserInputDTO.java`
- `src/main/java/com/pawperfect/pawperfect_backend/DTO/UserDTO.java`
- `src/main/java/com/pawperfect/pawperfect_backend/DTO/LoginRequestDTO.java`
- `src/main/java/com/pawperfect/pawperfect_backend/repository/UserRepositoy.java`
- `src/main/java/com/pawperfect/pawperfect_backend/Service/UserService.java`
- `src/main/java/com/pawperfect/pawperfect_backend/controller/UserController.java`
- `src/main/java/com/pawperfect/pawperfect_backend/controller/RoleProtectedController.java`
- `src/main/java/com/pawperfect/pawperfect_backend/config/SecurityConfig.java`
- `src/main/java/com/pawperfect/pawperfect_backend/config/CustomUserDetailsService.java`
- `src/main/java/com/pawperfect/pawperfect_backend/exception/GlobalExceptionHandler.java`
- `src/main/resources/application.properties`

---

## Parte 1 - Entita User (senza logica auth completa)

In questa fase pensi al dominio dati: "come rappresento un utente nel DB".

### 1.1 Entity User

Nel progetto e cosi:

```java
@Entity
@Table(name = "users")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // PK autoincrement

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String surname;

    @Column(nullable = false, unique = true)
    private String email; // unique: non puoi registrare 2 email uguali

    @Column(nullable = false)
    private String password; // ATTENZIONE: qui andra hashata, mai plain text

    public enum Roles {
        USER, ADMIN
    }

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Roles role; // salvato come testo: USER/ADMIN
}
```

Perche e fatta cosi:

- `@Entity` + `@Table`: collega la classe alla tabella SQL.
- `id` auto-generato: non lo passi dal client.
- `email unique`: fondamentale per login affidabile.
- `role` come enum: evita typo tipo "admn".

### 1.2 DTO: input vs output

Nel progetto ci sono 2 DTO principali per user:

`UserInputDTO` (input da client, es. register):

```java
@Data
public class UserInputDTO {
    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Surname is required")
    private String surname;

    @Email(message = "Formato email non valido")
    private String email;

    @NotBlank(message = "Password obbligatoria")
    @Size(min = 16, max = 100)
    @Pattern(regexp = "^(?=(?:.*\\d){2,})(?=.*[A-Z]).*$")
    private String password;

    @NotNull(message = "Role is required")
    private Roles role;
}
```

`UserDTO` (output verso client, senza password):

```java
@Data
public class UserDTO {
    private Long id;
    private String name;
    private String surname;
    private String email;
    private Roles role;
    // niente password: non deve uscire mai nelle response
}
```

Regola d'oro JR:

- input DTO puo contenere campi sensibili
- output DTO non deve mai esporre password/hash

### 1.3 Repository

Il repository estende `JpaRepository`, quindi hai CRUD base gia pronto.

Nel progetto:

```java
public interface UserRepositoy extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
    // Optional forza a gestire il caso "utente non trovato"

    boolean existsByEmail(String email);
    // usato in register per bloccare email duplicate
}
```

---

## Parte 2 - Integrare Register/Login

Questa e la parte che rende la entity "viva" dal punto di vista API.

### 2.1 Service: logica applicativa

In `UserService` ci sono 3 blocchi importanti:

1. conversioni DTO/Entity
2. register con hash password
3. login con verifica credenziali

Snippet semplificato (allineato al codice attuale):

```java
@Service
public class UserService {

    private final UserRepositoy userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepositoy userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private User convertToEntity(UserInputDTO dto) {
        User user = new User();
        user.setName(dto.getName());
        user.setSurname(dto.getSurname());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword()); // qui arriva raw, poi verra hashata
        user.setRole(dto.getRole());
        return user;
    }

    private UserDTO convertToDTO(User user) {
        UserDTO out = new UserDTO();
        out.setId(user.getId());
        out.setName(user.getName());
        out.setSurname(user.getSurname());
        out.setEmail(user.getEmail());
        out.setRole(user.getRole());
        return out;
    }

    public UserDTO createUser(UserInputDTO userInputDTO) {
        if (userRepository.existsByEmail(userInputDTO.getEmail())) {
            throw new EmailAlreadyExistsException("Email gia registrata");
        }

        User user = convertToEntity(userInputDTO);
        user.setPassword(passwordEncoder.encode(userInputDTO.getPassword()));
        // punto chiave: salvi hash, non password in chiaro

        User saved = userRepository.save(user);
        return convertToDTO(saved);
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException("Utente non trovato con email: " + email));
    }

    public UserDTO authenticate(String email, String rawPassword) {
        User user = findByEmail(email);

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            throw new InvalidCredentialsException("Credenziali non valide");
        }
        // matches confronta raw input con hash salvata

        return convertToDTO(user);
    }
}
```

### 2.2 Controller: endpoint REST

Nel progetto il controller espone 2 endpoint:

- `POST /api/auth/register`
- `POST /api/auth/login`

Snippet:

```java
@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(@Valid @RequestBody UserInputDTO body) {
        UserDTO createdUser = userService.createUser(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdUser);
    }

    @PostMapping("/login")
    public ResponseEntity<UserDTO> login(@Valid @RequestBody LoginRequestDTO body) {
        UserDTO authenticated = userService.authenticate(body.getEmail(), body.getPassword());
        return ResponseEntity.ok(authenticated);
    }
}
```

Perche `LoginRequestDTO` separato?

- login richiede solo email + password
- register richiede anche name/surname/role
- separare DTO evita contratti API confusi

### 2.3 SecurityConfig: rendere pubblici register/login

Se hai Spring Security, senza config dedicata i POST possono risultare bloccati.

Nel progetto:

```java
@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .anyRequest().authenticated())
            .httpBasic(Customizer.withDefaults());

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

Spiegazione JR:

- `/api/auth/**` aperto per register/login.
- il resto autenticato.
- `PasswordEncoder` e il bean usato dal service.

### 2.4 Gestione errori centralizzata

Per non mettere `try/catch` ovunque, il progetto usa `@RestControllerAdvice`.

Snippet:

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(EmailAlreadyExistsException.class)
    public ResponseEntity<Map<String, Object>> handleEmailAlreadyExists(EmailAlreadyExistsException ex) {
        return buildError(HttpStatus.CONFLICT, ex.getMessage()); // 409
    }

    @ExceptionHandler(InvalidCredentialsException.class)
    public ResponseEntity<Map<String, Object>> handleInvalidCredentials(InvalidCredentialsException ex) {
        return buildError(HttpStatus.UNAUTHORIZED, ex.getMessage()); // 401
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        // ritorna 400 + dettagli campi invalidi
    }
}
```

Risultato: frontend riceve errori coerenti e facili da gestire.

### 2.5 Config DB per test locale

Nel progetto:

```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/pawperfect_db?useSSL=false&serverTimezone=UTC}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
spring.jpa.hibernate.ddl-auto=update
```

Con `ddl-auto=update`, Hibernate crea/aggiorna le tabelle mancanti senza cancellare dati.

---

## Parte 3 - Integrare i ruoli (attualmente non completati)

Situazione attuale:

- il ruolo esiste nel DB (`User.role`)
- il ruolo viene salvato in register
- il ruolo viene anche usato da Spring Security per autorizzare endpoint ADMIN/USER

Quindi il sistema ruoli e **implementato a livello base** (mapping + endpoint protetti), ma con margini di miglioramento.

### 3.1 Problema da risolvere per primo

`UserInputDTO` accetta `role` dal client.
In questo progetto, per scelta di business, e ammesso che l'utente scelga `USER` o `ADMIN` in registrazione.

Nota JR importante:

- questa scelta semplifica il flusso ma aumenta il rischio sicurezza
- se il requisito cambia, la mitigazione minima e forzare `USER` lato server in `createUser`
- alternativa robusta: richiedere verifica addizionale per `ADMIN` (invito, whitelist, approvazione)

Esempio service (idea):

```java
public UserDTO createUser(UserInputDTO dto) {
    if (userRepository.existsByEmail(dto.getEmail())) {
        throw new EmailAlreadyExistsException("Email gia registrata");
    }

    User user = convertToEntity(dto);
    user.setRole(User.Roles.USER); // forza ruolo default, non fidarti del body client
    user.setPassword(passwordEncoder.encode(dto.getPassword()));

    return convertToDTO(userRepository.save(user));
}
```

### 3.2 Cosa manca per un sistema ruoli completo

Nel codice corrente sono gia presenti questi blocchi:

1. `UserDetailsService` custom (`CustomUserDetailsService`):

- carica utente dal DB
- converte `role` in `GrantedAuthority` (es. `ROLE_ADMIN`)

2. regole autorizzative su endpoint:

- in `SecurityConfig`: `/api/admin/**` richiede `ADMIN`
- in `SecurityConfig`: `/api/users/**` richiede `USER` o `ADMIN`

3. endpoint protetti di esempio:

- `GET /api/admin/ping`
- `GET /api/users/me`

I miglioramenti futuri consigliati restano:

4. meccanismo auth API piu moderno:

- opzione A: session + httpBasic/formLogin
- opzione B (consigliata API): JWT access token

5. test autorizzazione:

- user normale non deve chiamare endpoint admin
- admin deve poterlo fare

### 3.3 Esempio di regole endpoint (target finale)

Esempio concettuale legato agli endpoint pianificati:

```java
http.authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers(HttpMethod.GET, "/dogs", "/dogs/*").permitAll()
    .requestMatchers("/dogs/adopted", "/welfare-checks/**").hasRole("ADMIN")
    .requestMatchers(HttpMethod.POST, "/survey").hasRole("USER")
    .anyRequest().authenticated());
```

Nota JR:

- `hasRole("ADMIN")` in Spring confronta `ROLE_ADMIN` internamente.
- quindi l'authority finale deve essere coerente (prefisso `ROLE_`).

---

## Checklist JR: quando puoi dire "fatto"

### A) Base User

- [ ] Entity `User` con email unique, password, role
- [ ] DTO input/output separati
- [ ] Repository con `findByEmail` e `existsByEmail`

### B) Register/Login

- [ ] `POST /api/auth/register` funzionante
- [ ] `POST /api/auth/login` funzionante
- [ ] password hashata in DB
- [ ] errori business mappati (409/401/400)

### C) Ruoli completi

- [ ] policy ruolo in register chiarita (scelta libera vs blocco ADMIN)
- [x] ruoli mappati in authorities di Spring Security
- [x] endpoint protetti con `hasRole` / `hasAnyRole`
- [ ] test su percorsi USER vs ADMIN

---

## Suggerimento pratico per rifarlo in futuro

Ordine consigliato di implementazione:

1. Entity + Repository + DTO
2. Register con hash password
3. Login con verifica credenziali
4. Exception handler centrale
5. Security HTTP di base
6. Ruoli avanzati (authorities + regole endpoint + test)

Se segui questo ordine riduci i bug e fai debug piu facilmente.
