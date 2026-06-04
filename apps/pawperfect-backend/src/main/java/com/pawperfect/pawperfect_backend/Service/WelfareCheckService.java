package com.pawperfect.pawperfect_backend.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.pawperfect.pawperfect_backend.DTO.WelfareCheckDTO;
import com.pawperfect.pawperfect_backend.DTO.WelfareCheckInputDTO;
import com.pawperfect.pawperfect_backend.entity.Dog;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.entity.WelfareCheck;
import com.pawperfect.pawperfect_backend.exception.DogNotFoundException;
import com.pawperfect.pawperfect_backend.exception.UserNotFoundException;
import com.pawperfect.pawperfect_backend.repository.DogRepository;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;
import com.pawperfect.pawperfect_backend.repository.WelfareCheckRepository;

@Service
public class WelfareCheckService {

    private final WelfareCheckRepository welfareCheckRepository;
    private final DogRepository dogRepository;
    private final UserRepositoy userRepository;

    public WelfareCheckService(WelfareCheckRepository welfareCheckRepository, DogRepository dogRepository,
            UserRepositoy userRepository) {
        this.welfareCheckRepository = welfareCheckRepository;
        this.dogRepository = dogRepository;
        this.userRepository = userRepository;
    }

    private WelfareCheck convertToEntity(WelfareCheckInputDTO welfareCheckInputDTO) {
        Dog dog = dogRepository.findById(welfareCheckInputDTO.getDogId())
                .orElseThrow(() -> new DogNotFoundException(
                        "Cane non trovato con id: " + welfareCheckInputDTO.getDogId()));

        User admin = userRepository.findById(welfareCheckInputDTO.getAdminId())
                .orElseThrow(() -> new UserNotFoundException(
                        "Utente admin non trovato con id: " + welfareCheckInputDTO.getAdminId()));

        WelfareCheck welfareCheck = new WelfareCheck();
        welfareCheck.setDog(dog);
        welfareCheck.setAdmin(admin);
        welfareCheck.setDataControllo(welfareCheckInputDTO.getDataControllo());
        welfareCheck.setNote(welfareCheckInputDTO.getNote());
        welfareCheck.setEsito(welfareCheckInputDTO.getEsito());
        return welfareCheck;
    }

    private WelfareCheckDTO convertToDTO(WelfareCheck welfareCheck) {
        WelfareCheckDTO welfareCheckDTO = new WelfareCheckDTO();
        welfareCheckDTO.setId(welfareCheck.getId());
        welfareCheckDTO.setDogId(welfareCheck.getDog().getId());
        welfareCheckDTO.setAdminId(welfareCheck.getAdmin().getId());
        welfareCheckDTO.setDataControllo(welfareCheck.getDataControllo());
        welfareCheckDTO.setNote(welfareCheck.getNote());
        welfareCheckDTO.setEsito(welfareCheck.getEsito());
        return welfareCheckDTO;
    }

    public WelfareCheckDTO createWelfareCheck(WelfareCheckInputDTO welfareCheckInputDTO) {
        WelfareCheck welfareCheck = convertToEntity(welfareCheckInputDTO);
        WelfareCheck savedWelfareCheck = welfareCheckRepository.save(welfareCheck);
        return convertToDTO(savedWelfareCheck);
    }

    public List<WelfareCheckDTO> getWelfareChecksByDogId(Long dogId) {
        return welfareCheckRepository.findByDog_Id(dogId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
}
