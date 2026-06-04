# Guida JR: WelfareCheck (PawPerfect Backend)

Questa guida spiega come e stata implementata la parte WelfareCheck nel progetto, usando solo i file reali presenti nel codice.

Obiettivo:

- capire quali file nuovi sono stati aggiunti per WelfareCheck
- capire il flusso completo dal payload fino alla risposta
- capire cosa e ancora da completare senza inventare nulla

---

## Mappa rapida dei file WelfareCheck

- src/main/java/com/pawperfect/pawperfect_backend/entity/WelfareCheck.java
- src/main/java/com/pawperfect/pawperfect_backend/repository/WelfareCheckRepository.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/WelfareCheckInputDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/WelfareCheckDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/Service/WelfareCheckService.java
- src/main/java/com/pawperfect/pawperfect_backend/controller/WelfareCheckController.java
- src/test/java/com/pawperfect/pawperfect_backend/Service/WelfareCheckServiceTest.java

---

## Parte 1 - Entity WelfareCheck

### 1.1 Classe entity

Nel progetto e cosi:

```java
@Entity
@Table(name = "welfare_checks")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class WelfareCheck {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "dog_id", nullable = false)
    private Dog dog;

    @ManyToOne(optional = false)
    @JoinColumn(name = "admin_id", nullable = false)
    private User admin;

    @Column(name = "data_controllo", nullable = false)
    private LocalDate dataControllo;

    @Column(nullable = false)
    private String note;

    @Column(nullable = false)
    private String esito;

    // TODO: confermare se esito va mantenuto String o convertito in enum condiviso di dominio
}
```

Spiegazione semplice:

- `dog` e la relazione diretta verso l'entity Dog.
- `admin` e la relazione verso utente admin (User).
- `dataControllo`, `note`, `esito` sono campi obbligatori.
- e presente 1 TODO reale: possibile enum per esito.

---

## Parte 2 - Repository e DTO

### 2.1 Repository

```java
public interface WelfareCheckRepository extends JpaRepository<WelfareCheck, Long> {

    List<WelfareCheck> findByDog_Id(Long dogId);
}
```

Spiegazione:

- fornisce CRUD automatico.
- aggiunge ricerca per `dogId`, utile per storico controlli di un cane.

### 2.2 DTO input

```java
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WelfareCheckInputDTO {

    @NotNull(message = "Dog id is required")
    private Long dogId;

    @NotNull(message = "Admin id is required")
    private Long adminId;

    @NotNull(message = "Data controllo is required")
    private LocalDate dataControllo;

    @NotBlank(message = "Note is required")
    private String note;

    @NotBlank(message = "Esito is required")
    private String esito;
}
```

Spiegazione:

- rappresenta i dati richiesti per creare un controllo welfare.
- valida campi obbligatori con Bean Validation.

### 2.3 DTO output

```java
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
```

Spiegazione:

- risposta pulita per il client.
- include gli stessi dati utili del controllo salvato.

---

## Parte 3 - Service

### 3.1 Logica applicativa WelfareCheck

Snippet reale:

```java
private WelfareCheck convertToEntity(WelfareCheckInputDTO welfareCheckInputDTO) {
    User admin = userRepository.findById(welfareCheckInputDTO.getAdminId())
            .orElseThrow(() -> new UserNotFoundException(
                    "Utente admin non trovato con id: " + welfareCheckInputDTO.getAdminId()));

    WelfareCheck welfareCheck = new WelfareCheck();
    welfareCheck.setDogId(welfareCheckInputDTO.getDogId());
    welfareCheck.setAdmin(admin);
    welfareCheck.setDataControllo(welfareCheckInputDTO.getDataControllo());
    welfareCheck.setNote(welfareCheckInputDTO.getNote());
    welfareCheck.setEsito(welfareCheckInputDTO.getEsito());
    return welfareCheck;
}

public WelfareCheckDTO createWelfareCheck(WelfareCheckInputDTO welfareCheckInputDTO) {
    WelfareCheck welfareCheck = convertToEntity(welfareCheckInputDTO);
    WelfareCheck savedWelfareCheck = welfareCheckRepository.save(welfareCheck);
    return convertToDTO(savedWelfareCheck);
}

public List<WelfareCheckDTO> getWelfareChecksByDogId(Long dogId) {
    return welfareCheckRepository.findByDog_Id(dogId).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
}
```

Spiegazione:

- controlla che admin esista nel DB.
- mappa i campi dal DTO all'entity.
- salva il record e ritorna DTO output.
- recupera lista controlli filtrando per `dogId`.

---

## Parte 4 - Controller

### 4.1 Endpoint WelfareCheck

```java
@RestController
@RequestMapping("/welfare-checks")
public class WelfareCheckController {

    @PostMapping
    public ResponseEntity<WelfareCheckDTO> createWelfareCheck(
            @Valid @RequestBody WelfareCheckInputDTO welfareCheckInputDTO) {
        WelfareCheckDTO createdWelfareCheck = welfareCheckService.createWelfareCheck(welfareCheckInputDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdWelfareCheck);
    }

    @GetMapping("/{dogId}")
    public ResponseEntity<List<WelfareCheckDTO>> getByDogId(@PathVariable Long dogId) {
        return ResponseEntity.ok(welfareCheckService.getWelfareChecksByDogId(dogId));
    }
}
```

Spiegazione:

- `POST /welfare-checks` crea un nuovo controllo.
- `GET /welfare-checks/{dogId}` legge lo storico per cane.
- il controller delega tutto al service.

---

## Parte 5 - Test

### 5.1 Test service WelfareCheck

Snippet reale:

```java
@Test
void createWelfareCheckShouldMapAndSaveData() {
    WelfareCheckInputDTO inputDTO = new WelfareCheckInputDTO(
            10L,
            2L,
            LocalDate.of(2026, 3, 23),
            "Controllo regolare",
            "POSITIVO");

    User admin = new User();
    admin.setId(2L);

    WelfareCheck saved = new WelfareCheck();
    saved.setId(8L);
    saved.setDogId(inputDTO.getDogId());
    saved.setAdmin(admin);
    saved.setDataControllo(inputDTO.getDataControllo());
    saved.setNote(inputDTO.getNote());
    saved.setEsito(inputDTO.getEsito());

    when(userRepository.findById(2L)).thenReturn(java.util.Optional.of(admin));
    when(welfareCheckRepository.save(any(WelfareCheck.class))).thenReturn(saved);

    WelfareCheckDTO result = welfareCheckService.createWelfareCheck(inputDTO);

    assertNotNull(result);
    assertEquals(8L, result.getId());
    assertEquals(10L, result.getDogId());
    assertEquals(2L, result.getAdminId());
    assertEquals("Controllo regolare", result.getNote());
    assertEquals("POSITIVO", result.getEsito());
}
```

Spiegazione:

- valida mapping e persistenza logica del metodo create.
- conferma che i dati finali nel DTO siano corretti.

---

## Checklist WelfareCheck

- [x] Entity WelfareCheck mappata
- [x] Repository WelfareCheck creato
- [x] DTO input/output creati
- [x] Service WelfareCheck creato
- [x] Controller WelfareCheck creato
- [x] Test base service creato
- [x] relazione JPA a Dog presente
- [ ] decisione finale su `esito` (String vs enum)

---

## Suggerimento pratico

Ordine consigliato per evolvere WelfareCheck:

1. creare entity Dog
2. decidere enum ufficiale per `esito`
3. aggiungere test controller e test integrazione DB
