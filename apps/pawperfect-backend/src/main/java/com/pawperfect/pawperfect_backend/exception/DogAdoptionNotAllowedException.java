package com.pawperfect.pawperfect_backend.exception;

//serve a lanciare un'eccezione quando un utente non è autorizzato ad adottare un cane, ad esempio se non ha i requisiti necessari o se il cane non è disponibile per l'adozione.
public class DogAdoptionNotAllowedException extends RuntimeException {
    public DogAdoptionNotAllowedException(String message) {
        super(message);
    }
}