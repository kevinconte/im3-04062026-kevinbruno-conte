# Guida JR: Entity Survey e WelfareCheck (PawPerfect Backend)

Questa guida spiega in modo semplice cosa e stato fatto finora per le nuove entity Survey e WelfareCheck, usando solo i file reali presenti nel progetto.

Obiettivo:

- capire quali file sono stati creati/modificati
- capire cosa contiene ogni file
- capire perche sono state fatte queste scelte
- capire cosa e completo e cosa e ancora da confermare

---

## Mappa rapida dei file coinvolti

- src/main/java/com/pawperfect/pawperfect_backend/entity/Survey.java
- src/main/java/com/pawperfect/pawperfect_backend/entity/WelfareCheck.java
- src/main/java/com/pawperfect/pawperfect_backend/entity/User.java (riferimento gia esistente usato dalle relazioni)

---

## Parte 1 - Cosa e stato implementato

In questo task e stato fatto solo il livello entity JPA per il dominio Survey/WelfareCheck.

Quindi:

- fatto: mapping tabelle e colonne
- fatto: relazioni certe verso User
- fatto: TODO espliciti dove mancano conferme
- non fatto: repository, service, controller, DTO, migration, test

---

## Parte 2 - Entity Survey

### 2.1 Codice reale della classe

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

### 2.2 Spiegazione semplice sotto il codice

- @Entity: dice che Survey e una classe da salvare nel database.
- @Table(name = "surveys"): collega la classe alla tabella chiamata surveys.
- id con @Id + @GeneratedValue: e la chiave primaria, generata automaticamente.
- user con @ManyToOne e @JoinColumn("user_id"): ogni survey appartiene a un utente.
- createdAt con @Column("created_at"): salva data e ora di creazione.
- TODO finale: il progetto deve ancora confermare il tipo SQL definitivo di created_at.

### 2.3 Perche e stata fatta cosi

Survey e stata modellata cosi per rispettare il dominio indicato: id, user_id, created_at.
La relazione con User e stata inserita perche user_id e chiaramente una chiave esterna verso users.

---

## Parte 3 - Entity WelfareCheck

### 3.1 Codice reale della classe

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

### 3.2 Spiegazione semplice sotto il codice

- @Entity e @Table("welfare_checks"): mappano la classe alla tabella welfare_checks.
- id: chiave primaria auto-generata.
- dog: relazione diretta al cane controllato tramite dog_id.
- admin: relazione obbligatoria verso User tramite admin_id.
- dataControllo: data del controllo.
- note: testo note, obbligatorio.
- esito: risultato, obbligatorio.
- TODO su esito: va confermato se restare String o diventare enum.

### 3.3 Perche e stata fatta cosi

WelfareCheck e stata modellata sui campi realmente disponibili nel dominio:
id, dog_id, admin_id, data_controllo, note, esito.
La relazione con User e certa (admin_id) e ora anche la relazione con Dog e presente (dog_id).

---

## Parte 4 - Collegamento tra i file

Come lavorano insieme, in modo semplice:

1. User e la classe utente gia presente nel progetto.
2. Survey usa User nel campo user per sapere chi ha compilato la survey.
3. WelfareCheck usa User nel campo admin per sapere quale admin ha registrato il controllo.
4. Entrambe le classi usano annotazioni JPA per trasformare oggetti Java in righe database.

Mini esempio concettuale:

```text
Survey: salva id + user_id + created_at
WelfareCheck: salva id + dog_id + admin_id + data_controllo + note + esito
```

Spiegazione del mini esempio:

- la prima riga mostra i dati minimi che vengono salvati per una survey
- la seconda riga mostra i dati minimi che vengono salvati per un welfare check

---

## Parte 5 - Glossario rapido

- Entity: classe Java che rappresenta una tabella del database.
- JPA: tecnologia che collega classi Java e tabelle SQL.
- Tabella: contenitore di righe nel database.
- Colonna: singolo campo dentro una tabella.
- Relazione: collegamento tra due tabelle.
- Chiave primaria: id unico di una riga.
- Chiave esterna: colonna che punta alla chiave primaria di un'altra tabella.

---

## Parte 6 - Cosa manca ancora (TODO reali)

Completo:

- entity Survey creata e mappata
- entity WelfareCheck creata e mappata
- relazioni certe verso User configurate
- relazione con Dog configurata

Da completare (senza inventare):

- confermare tipo definitivo di created_at in Survey
- decidere formalmente se esito deve essere String o enum
