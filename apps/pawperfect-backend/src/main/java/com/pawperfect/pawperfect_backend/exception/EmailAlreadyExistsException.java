package com.pawperfect.pawperfect_backend.exception;

// Eccezione lanciata in fase di registrazione se la email e gia presente.
public class EmailAlreadyExistsException extends RuntimeException {

    public EmailAlreadyExistsException(String message) {
        super(message);
    }
}
