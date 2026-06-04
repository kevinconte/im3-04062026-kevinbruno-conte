package com.pawperfect.pawperfect_backend.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.pawperfect.pawperfect_backend.DTO.DogAdoptInputDTO;
import com.pawperfect.pawperfect_backend.DTO.DogDTO;
import com.pawperfect.pawperfect_backend.DTO.DogInputDTO;
import com.pawperfect.pawperfect_backend.entity.Dog;
import com.pawperfect.pawperfect_backend.entity.Dog.DogStatus;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.exception.DogAdoptionNotAllowedException;
import com.pawperfect.pawperfect_backend.exception.DogNotFoundException;
import com.pawperfect.pawperfect_backend.exception.UserNotFoundException;
import com.pawperfect.pawperfect_backend.repository.DogRepository;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;

@Service
public class DogService {

    private final DogRepository dogRepository;
    private final UserRepositoy userRepository;

    public DogService(DogRepository dogRepository, UserRepositoy userRepository) {
        this.dogRepository = dogRepository;
        this.userRepository = userRepository;
    }

    // Lista completa cani: endpoint pubblico.
    @Transactional(readOnly = true)
    public List<DogDTO> getAllDogs() {
        return dogRepository.findAll().stream().map(this::convertToDTO).toList();
    }

    // Dettaglio singolo cane per id.
    @Transactional(readOnly = true)
    public DogDTO getDogById(Long id) {
        return convertToDTO(getDogEntityById(id));
    }

    // Creazione da input DTO con regole di coerenza sullo stato adozione.
    @Transactional
    public DogDTO createDog(DogInputDTO dogInputDTO) {
        Dog dog = new Dog();
        applyInputToEntity(dogInputDTO, dog);
        validateAdoptionConsistencyForManualStatusChange(dog);
        Dog savedDog = dogRepository.save(dog);
        return convertToDTO(savedDog);
    }

    // Update classico: recupero, applico modifiche, validazione regole e
    // salvataggio.
    @Transactional
    public DogDTO updateDog(Long id, DogInputDTO dogInputDTO) {
        Dog dog = getDogEntityById(id);
        applyInputToEntity(dogInputDTO, dog);
        validateAdoptionConsistencyForManualStatusChange(dog);
        Dog savedDog = dogRepository.save(dog);
        return convertToDTO(savedDog);
    }

    // Flusso adozione dedicato: qui settiamo adottante, data adozione e stato
    // finale ADOPTED.
    @Transactional
    public DogDTO adoptDog(Long id, DogAdoptInputDTO dogAdoptInputDTO) {
        Dog dog = getDogEntityById(id);

        // Evitiamo doppie adozioni dello stesso cane.
        if (DogStatus.ADOPTED.equals(dog.getStato()) && dog.getAdoptedBy() != null) {
            throw new DogAdoptionNotAllowedException("Il cane risulta gia adottato");
        }

        User adopter = userRepository.findById(dogAdoptInputDTO.getAdoptedByUserId())
                .orElseThrow(() -> new UserNotFoundException(
                        "Utente non trovato con id: " + dogAdoptInputDTO.getAdoptedByUserId()));

        dog.setAdoptedBy(adopter);
        dog.setAdoptionDate(
                dogAdoptInputDTO.getAdoptionDate() != null ? dogAdoptInputDTO.getAdoptionDate() : LocalDate.now());
        dog.setStato(DogStatus.ADOPTED);

        Dog savedDog = dogRepository.save(dog);
        return convertToDTO(savedDog);
    }

    @Transactional
    public void deleteDog(Long id) {
        Dog dog = getDogEntityById(id);
        if (dog.getImageUrl() != null) {
            try {
                String filename = dog.getImageUrl().replace("/uploads/dogs/", "");
                Files.deleteIfExists(UPLOAD_DIR.resolve(filename));
            } catch (IOException ignored) {
            }
        }
        dogRepository.delete(dog);
    }

    @Transactional(readOnly = true)
    public List<DogDTO> getAdoptedDogs() {
        return dogRepository.findByStato(DogStatus.ADOPTED).stream().map(this::convertToDTO).toList();
    }

    private static final Path UPLOAD_DIR = Paths.get("uploads/dogs").toAbsolutePath();

    @Transactional
    public DogDTO uploadImage(Long id, MultipartFile file) {
        Dog dog = getDogEntityById(id);

        String originalFilename = file.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        }
        String filename = UUID.randomUUID() + extension;

        try {
            Files.createDirectories(UPLOAD_DIR);
            Path target = UPLOAD_DIR.resolve(filename);
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new RuntimeException("Errore nel salvataggio dell'immagine", e);
        }

        dog.setImageUrl("/uploads/dogs/" + filename);
        Dog savedDog = dogRepository.save(dog);
        return convertToDTO(savedDog);
    }

    private Dog getDogEntityById(Long id) {
        return dogRepository.findById(id)
                .orElseThrow(() -> new DogNotFoundException("Cane non trovato con id: " + id));
    }

    // Mapping input -> entity (serve sia in create sia in update).
    private void applyInputToEntity(DogInputDTO dogInputDTO, Dog dog) {
        dog.setCanile(dogInputDTO.getCanile());
        dog.setNome(dogInputDTO.getNome());
        dog.setRazza(dogInputDTO.getRazza());
        dog.setEta(dogInputDTO.getEta());
        dog.setTaglia(dogInputDTO.getTaglia());
        dog.setCarattere(dogInputDTO.getCarattere());
        dog.setBambiniOk(dogInputDTO.getBambiniOk());
        dog.setAnimaliOk(dogInputDTO.getAnimaliOk());
        dog.setEsperienzaRequired(dogInputDTO.getEsperienzaRequired());
        dog.setHoursNeeded(dogInputDTO.getHoursNeeded());
        dog.setStato(dogInputDTO.getStato());
    }

    private void validateAdoptionConsistencyForManualStatusChange(Dog dog) {
        if (DogStatus.ADOPTED.equals(dog.getStato()) && dog.getAdoptionDate() == null) {
            dog.setAdoptionDate(LocalDate.now());
        }

        if (!DogStatus.ADOPTED.equals(dog.getStato())) {
            dog.setAdoptedBy(null);
            dog.setAdoptionDate(null);
        }
    }

    // Mapping entity -> DTO: restituiamo solo il necessario per la response API.
    private DogDTO convertToDTO(Dog dog) {
        DogDTO dogDTO = new DogDTO();
        dogDTO.setId(dog.getId());
        dogDTO.setCanile(dog.getCanile());
        dogDTO.setNome(dog.getNome());
        dogDTO.setRazza(dog.getRazza());
        dogDTO.setEta(dog.getEta());
        dogDTO.setTaglia(dog.getTaglia());
        dogDTO.setCarattere(dog.getCarattere());
        dogDTO.setBambiniOk(dog.getBambiniOk());
        dogDTO.setAnimaliOk(dog.getAnimaliOk());
        dogDTO.setEsperienzaRequired(dog.getEsperienzaRequired());
        dogDTO.setHoursNeeded(dog.getHoursNeeded());
        dogDTO.setStato(dog.getStato());
        dogDTO.setAdoptedByUserId(dog.getAdoptedBy() != null ? dog.getAdoptedBy().getId() : null);
        dogDTO.setAdoptionDate(dog.getAdoptionDate());
        dogDTO.setImageUrl(dog.getImageUrl());
        return dogDTO;
    }
}