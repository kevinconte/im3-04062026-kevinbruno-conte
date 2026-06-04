# Guida JR: Entita Dog (PawPerfect Backend)

Questa guida spiega in modo semplice i file che compongono la parte Dog nel backend.

Obiettivo:

- capire dove sta ogni responsabilita
- capire come passa una richiesta dagli endpoint al database
- avere una base chiara per estendere la feature senza rompere nulla

---

## Mappa rapida file Dog

- src/main/java/com/pawperfect/pawperfect_backend/entity/Dog.java
- src/main/java/com/pawperfect/pawperfect_backend/repository/DogRepository.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/DogInputDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/DogDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/DTO/DogAdoptInputDTO.java
- src/main/java/com/pawperfect/pawperfect_backend/Service/DogService.java
- src/main/java/com/pawperfect/pawperfect_backend/controller/DogController.java
- src/main/java/com/pawperfect/pawperfect_backend/exception/DogNotFoundException.java
- src/main/java/com/pawperfect/pawperfect_backend/exception/DogAdoptionNotAllowedException.java
- src/main/java/com/pawperfect/pawperfect_backend/exception/GlobalExceptionHandler.java
- src/main/java/com/pawperfect/pawperfect_backend/config/SecurityConfig.java

---

## 1) Entity: Dog.java

Ruolo del file:

- rappresenta la tabella dogs nel database
- definisce i campi persistiti
- definisce le enum di dominio (taglia e stato)
- definisce la relazione opzionale con User (adottante)

Punti chiave:

- id e auto-generato dal DB
- taglia e stato sono enum salvati come stringa
- adoptedBy e null finche il cane non viene adottato
- adoptionDate e opzionale

In pratica: la entity e il modello reale del dato in DB.

---

## 2) Repository: DogRepository.java

Ruolo del file:

- accesso al database per Dog con Spring Data JPA

Cosa offre:

- CRUD base grazie a JpaRepository
- metodo custom findByStato(...) per filtrare i cani ADOPTED
- query custom unlinkAdoptionsByUserId(...) utile per scollegare adozioni da un utente (caso manutenzione relazioni)

In pratica: il repository parla con il DB, senza SQL manuale nella maggior parte dei casi.

---

## 3) DTO input: DogInputDTO.java

Ruolo del file:

- descrive il payload in ingresso per create e update
- applica validazioni Bean Validation

Esempi di regole:

- nome e razza obbligatori e con lunghezza minima
- eta tra 0 e 30
- hoursNeeded tra 0 e 24
- taglia e stato obbligatori
- boolean obbligatori per compatibilita (bambini, animali, esperienza)

In pratica: blocca dati sporchi prima di arrivare al service.

---

## 4) DTO output: DogDTO.java

Ruolo del file:

- formato di risposta verso il client

Perche separarlo dalla entity:

- eviti di esporre direttamente il modello DB
- puoi decidere esattamente cosa mandare in response
- hai un contratto API stabile anche se il DB cambia

In pratica: e il payload pulito delle API.

---

## 5) DTO adozione: DogAdoptInputDTO.java

Ruolo del file:

- payload specifico per endpoint di adozione

Campi principali:

- adoptedByUserId: obbligatorio e positivo
- adoptionDate: opzionale, ma se presente deve essere nel passato o oggi

In pratica: separa il caso adozione dal normale update, cosi la regola di business resta chiara.

---

## 6) Service: DogService.java

Ruolo del file:

- cuore della logica applicativa
- mapping DTO <-> Entity
- controlli di coerenza di business
- gestione transazionale

Metodi principali:

- getAllDogs(): ritorna tutti i cani
- getDogById(id): dettaglio cane
- createDog(input): crea nuovo cane con validazioni di dominio
- updateDog(id, input): aggiorna cane esistente
- adoptDog(id, input): esegue adozione vera (utente + data + stato ADOPTED)
- getAdoptedDogs(): ritorna solo cani adottati

Regole importanti:

- se il cane e gia ADOPTED con adoptedBy valorizzato, non puo essere adottato di nuovo
- lo stato ADOPTED richiede un adottante valido
- user adottante deve esistere

In pratica: tutte le decisioni di business stanno qui, non nel controller.

---

## 7) Controller: DogController.java

Ruolo del file:

- espone gli endpoint REST
- riceve request
- valida input con @Valid
- delega al service
- restituisce status code corretti

Endpoint esposti:

- GET /dogs
- GET /dogs/{id}
- POST /dogs
- PUT /dogs/{id}
- PUT /dogs/{id}/adopt
- GET /dogs/adopted

In pratica: il controller e la porta HTTP, ma non contiene business logic complessa.

---

## 8) Eccezioni di dominio

File:

- DogNotFoundException.java
- DogAdoptionNotAllowedException.java

Ruolo:

- esprimono errori di dominio in modo esplicito

Esempi:

- cane non trovato -> DogNotFoundException
- adozione non valida (es. doppia adozione) -> DogAdoptionNotAllowedException

In pratica: rendono il codice piu leggibile e semplificano la gestione errori centralizzata.

---

## 9) GlobalExceptionHandler.java

Ruolo del file:

- traduce eccezioni in risposte HTTP uniformi

Mappa tipica:

- DogNotFoundException -> 404
- DogAdoptionNotAllowedException -> 409
- errori di validazione DTO -> 400

In pratica: evita try/catch ripetuti nei controller e mantiene risposte consistenti.

---

## 10) SecurityConfig.java (impatto su Dog)

Ruolo del file:

- definisce chi puo chiamare cosa

Regole Dog correnti:

- GET /dogs e GET /dogs/{id}: PUBLIC
- POST /dogs, PUT /dogs/\*\*, GET /dogs/adopted: ADMIN

In pratica: controlla l accesso in base al ruolo.

---

## Flusso completo di una request (esempio adozione)

1. Client chiama PUT /dogs/{id}/adopt con DogAdoptInputDTO.
2. DogController valida il body e chiama DogService.adoptDog(...).
3. DogService:
   - recupera il cane
   - controlla che non sia gia adottato
   - recupera utente adottante
   - imposta adoptedBy, adoptionDate, stato ADOPTED
   - salva su DB
4. DogDTO viene restituito al client.
5. Se qualcosa va male, GlobalExceptionHandler costruisce l errore HTTP corretto.

---

## Suggerimenti JR per lavorare bene su questa feature

- aggiungi sempre prima DTO e validazioni, poi service, poi controller
- non mettere logica di business nel controller
- se aggiungi nuovo stato in enum, rivedi le regole in DogService
- quando aggiungi endpoint, allinea anche SecurityConfig
- mantieni i messaggi di errore coerenti con GlobalExceptionHandler
