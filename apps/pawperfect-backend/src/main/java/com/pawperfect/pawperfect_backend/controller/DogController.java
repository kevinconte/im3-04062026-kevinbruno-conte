package com.pawperfect.pawperfect_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.pawperfect.pawperfect_backend.DTO.DogAdoptInputDTO;
import com.pawperfect.pawperfect_backend.DTO.DogDTO;
import com.pawperfect.pawperfect_backend.DTO.DogInputDTO;
import com.pawperfect.pawperfect_backend.Service.DogService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/dogs")
public class DogController {

    private final DogService dogService;

    public DogController(DogService dogService) {
        this.dogService = dogService;
    }

    // GET /dogs -> lista cani visibile pubblicamente.
    @GetMapping
    public ResponseEntity<List<DogDTO>> getAllDogs() {
        return ResponseEntity.ok(dogService.getAllDogs());
    }

    // GET /dogs/{id} -> dettaglio cane singolo.
    @GetMapping("/{id}")
    public ResponseEntity<DogDTO> getDogById(@PathVariable Long id) {
        return ResponseEntity.ok(dogService.getDogById(id));
    }

    // POST /dogs -> creazione cane (area admin).
    @PostMapping
    public ResponseEntity<DogDTO> createDog(@Valid @RequestBody DogInputDTO dogInputDTO) {
        DogDTO createdDog = dogService.createDog(dogInputDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdDog);
    }

    // PUT /dogs/{id} -> modifica dati cane (area admin).
    @PutMapping("/{id}")
    public ResponseEntity<DogDTO> updateDog(@PathVariable Long id, @Valid @RequestBody DogInputDTO dogInputDTO) {
        return ResponseEntity.ok(dogService.updateDog(id, dogInputDTO));
    }

    // PUT /dogs/{id}/adopt -> chiude l'adozione associando il cane a un utente.
    @PutMapping("/{id}/adopt")
    public ResponseEntity<DogDTO> adoptDog(@PathVariable Long id,
            @Valid @RequestBody DogAdoptInputDTO dogAdoptInputDTO) {
        return ResponseEntity.ok(dogService.adoptDog(id, dogAdoptInputDTO));
    }

    @PostMapping("/{id}/image")
    public ResponseEntity<DogDTO> uploadImage(@PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(dogService.uploadImage(id, file));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDog(@PathVariable Long id) {
        dogService.deleteDog(id);
        return ResponseEntity.noContent().build();
    }

    // GET /dogs/adopted -> lista cani gia adottati (area admin).
    @GetMapping("/adopted")
    public ResponseEntity<List<DogDTO>> getAdoptedDogs() {
        return ResponseEntity.ok(dogService.getAdoptedDogs());
    }
}