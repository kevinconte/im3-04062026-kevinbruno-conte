# Guida JR: Survey (PawPerfect Backend)

Questa guida spiega come e stata implementata la parte Survey nel progetto, usando solo i file reali presenti nel codice.

Obiettivo:

- capire quali file nuovi sono stati aggiunti per Survey
- capire cosa fanno entity, repository, DTO, service, controller e test
- capire i punti ancora da confermare

---

## Mappa rapida dei file Survey

- src/main/java/com/pawperfect/pawperfect_backend/entity/Survey.java
- src/main/java/com/pawperfect/pawperfect_backend/repository/SurveyRepository.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/SurveyInputDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/SurveyDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/Service/SurveyService.java
- src/main/java/com/pawperfect/pawperfect_backend/controller/SurveyController.java
- src/test/java/com/pawperfect/pawperfect_backend/Service/SurveyServiceTest.java

---

## Parte 1 - Entity Survey

### 1.1 Classe entity

Nel progetto e cosi:

```java
@Entity
@Table(name = "surveys")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Survey {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // TODO: confermare se created_at deve essere DATE o DATETIME/TIMESTAMP nello schema definitivo
}
```

Spiegazione semplice:

- `id` e la chiave primaria della survey.
- `user` collega ogni survey a un utente esistente.
- `createdAt` salva quando la survey e stata creata.
- e presente un TODO reale sul tipo definitivo di `created_at` lato DB.

---

## Parte 2 - Repository e DTO

### 2.1 Repository

```java
public interface SurveyRepository extends JpaRepository<Survey, Long> {

    List<Survey> findByUserId(Long userId);
}
```

Spiegazione:

- estende `JpaRepository`, quindi ha CRUD base automatico.
- aggiunge `findByUserId` per recuperare survey di uno specifico utente.

### 2.2 DTO input

```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SurveyInputDTO {

    @NotNull(message = "User id is required")
    private Long userId;

    @NotNull(message = "Created at is required")
    private LocalDateTime createdAt;
}
```

Spiegazione:

- serve per i dati in ingresso (request).
- usa validazione (`@NotNull`) sui campi obbligatori.

### 2.3 DTO output

```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SurveyDTO {

    private Long id;
    private Long userId;
    private LocalDateTime createdAt;
}
```

Spiegazione:

- serve per la risposta API.
- espone solo dati utili al client.

---

## Parte 3 - Service

### 3.1 Logica applicativa Survey

Snippet reale:

```java
private Survey convertToEntity(SurveyInputDTO surveyInputDTO) {
    User user = userRepository.findById(surveyInputDTO.getUserId())
            .orElseThrow(() -> new UserNotFoundException("Utente non trovato con id: " + surveyInputDTO.getUserId()));

    Survey survey = new Survey();
    survey.setUser(user);
    survey.setCreatedAt(surveyInputDTO.getCreatedAt());
    return survey;
}

public SurveyDTO createSurvey(SurveyInputDTO surveyInputDTO) {
    Survey survey = convertToEntity(surveyInputDTO);
    Survey savedSurvey = surveyRepository.save(survey);
    return convertToDTO(savedSurvey);
}

public List<SurveyDTO> getSurveyResults() {
    return surveyRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
}
```

Spiegazione:

- prima verifica che l'utente esista (`findById` su User).
- converte il DTO input in entity.
- salva la survey su database.
- converte l'entity in DTO output.
- recupera i risultati survey con `findAll`.

---

## Parte 4 - Controller

### 4.1 Endpoint Survey

```java
@RestController
@RequestMapping("/survey")
public class SurveyController {

    @PostMapping
    public ResponseEntity<SurveyDTO> createSurvey(@Valid @RequestBody SurveyInputDTO surveyInputDTO) {
        SurveyDTO createdSurvey = surveyService.createSurvey(surveyInputDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdSurvey);
    }

    @GetMapping("/results")
    public ResponseEntity<List<SurveyDTO>> getSurveyResults() {
        return ResponseEntity.ok(surveyService.getSurveyResults());
    }
}
```

Spiegazione:

- `POST /survey` crea una nuova survey.
- `GET /survey/results` ritorna la lista dei risultati.
- `@Valid` applica le validazioni definite nel DTO input.

---

## Parte 5 - Test

### 5.1 Test service Survey

Snippet reale:

```java
@Test
void createSurveyShouldMapAndSaveData() {
    SurveyInputDTO inputDTO = new SurveyInputDTO(1L, LocalDateTime.of(2026, 3, 23, 10, 0));

    User user = new User();
    user.setId(1L);

    Survey savedSurvey = new Survey();
    savedSurvey.setId(5L);
    savedSurvey.setUser(user);
    savedSurvey.setCreatedAt(inputDTO.getCreatedAt());

    when(userRepository.findById(1L)).thenReturn(java.util.Optional.of(user));
    when(surveyRepository.save(any(Survey.class))).thenReturn(savedSurvey);

    SurveyDTO result = surveyService.createSurvey(inputDTO);

    assertNotNull(result);
    assertEquals(5L, result.getId());
    assertEquals(1L, result.getUserId());
    assertEquals(inputDTO.getCreatedAt(), result.getCreatedAt());
}
```

Spiegazione:

- verifica che `createSurvey` faccia mapping e salvataggio corretti.
- usa Mockito per simulare repository senza DB reale.

---

## Checklist Survey

- [x] Entity Survey mappata
- [x] Repository Survey creato
- [x] DTO input/output creati
- [x] Service Survey creato
- [x] Controller Survey creato
- [x] Test base service creato
- [ ] conferma definitiva tipo DB di `created_at`

---

## Suggerimento pratico

Ordine consigliato per evolvere Survey:

1. confermare schema SQL definitivo `created_at`
2. aggiungere filtri paginati su risultati
3. aggiungere test controller (integrazione)
4. allineare policy security endpoint in `SecurityConfig`
