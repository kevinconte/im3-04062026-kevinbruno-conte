package com.pawperfect.pawperfect_backend.exception;

// Eccezione lanciata quando email/password non superano la verifica di login.
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(String message) {
        super(message);
    }
}
