package com.pawperfect.pawperfect_backend.exception;

// Eccezione usata quando una ricerca utente non trova risultati.
public class UserNotFoundException extends RuntimeException {

    public UserNotFoundException(String message) {
        super(message);
    }
}
