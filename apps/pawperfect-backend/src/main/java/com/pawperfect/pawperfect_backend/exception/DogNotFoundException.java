package com.pawperfect.pawperfect_backend.exception;

//serve a lanciare un'eccezione quando un cane non viene trovato, ad esempio quando si cerca di accedere a un cane che non esiste nel database o quando si tenta di adottare un cane che è già stato adottato.  
public class DogNotFoundException extends RuntimeException {
    public DogNotFoundException(String message) {
        super(message);
    }
}