package com.pawperfect.pawperfect_backend.repository;

import java.util.Optional; //Optional<Tipo> vuol dire Tipo o null

import org.springframework.data.jpa.repository.JpaRepository;

import com.pawperfect.pawperfect_backend.entity.User;

public interface UserRepositoy extends JpaRepository<User, Long> {

    // Restituisce Optional per gestire in modo esplicito il caso "utente assente".
    Optional<User> findByEmail(String email); //return Optional<User> con l'utente trovato o Optional.empty() se non esiste.
    // Query rapida usata in register per evitare email duplicate.
    boolean existsByEmail(String email); //return true se esiste almeno un utente con questa email, altrimenti false.

    // Implementa le operazioni C.R.U.D. per l'entità User in automatico, senza bisogno di scrivere codice aggiuntivo.

}