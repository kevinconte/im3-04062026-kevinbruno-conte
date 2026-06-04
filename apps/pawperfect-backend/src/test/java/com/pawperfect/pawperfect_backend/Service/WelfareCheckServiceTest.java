package com.pawperfect.pawperfect_backend.Service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

import java.time.LocalDate;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.pawperfect.pawperfect_backend.DTO.WelfareCheckDTO;
import com.pawperfect.pawperfect_backend.DTO.WelfareCheckInputDTO;
import com.pawperfect.pawperfect_backend.entity.Dog;
import com.pawperfect.pawperfect_backend.entity.User;
import com.pawperfect.pawperfect_backend.entity.WelfareCheck;
import com.pawperfect.pawperfect_backend.repository.DogRepository;
import com.pawperfect.pawperfect_backend.repository.UserRepositoy;
import com.pawperfect.pawperfect_backend.repository.WelfareCheckRepository;

@ExtendWith(MockitoExtension.class)
class WelfareCheckServiceTest {

    @Mock
    private WelfareCheckRepository welfareCheckRepository;

    @Mock
    private DogRepository dogRepository;

    @Mock
    private UserRepositoy userRepository;

    @InjectMocks
    private WelfareCheckService welfareCheckService;

    @Test
    void createWelfareCheckShouldMapAndSaveData() {
        WelfareCheckInputDTO inputDTO = new WelfareCheckInputDTO(
                10L,
                2L,
                LocalDate.of(2026, 3, 23),
                "Controllo regolare",
                "POSITIVO");

        Dog dog = new Dog();
        dog.setId(10L);

        User admin = new User();
        admin.setId(2L);

        WelfareCheck saved = new WelfareCheck();
        saved.setId(8L);
        saved.setDog(dog);
        saved.setAdmin(admin);
        saved.setDataControllo(inputDTO.getDataControllo());
        saved.setNote(inputDTO.getNote());
        saved.setEsito(inputDTO.getEsito());

        when(dogRepository.findById(10L)).thenReturn(java.util.Optional.of(dog));
        when(userRepository.findById(2L)).thenReturn(java.util.Optional.of(admin));
        when(welfareCheckRepository.save(any(WelfareCheck.class))).thenReturn(saved);

        WelfareCheckDTO result = welfareCheckService.createWelfareCheck(inputDTO);

        assertNotNull(result);
        assertEquals(8L, result.getId());
        assertEquals(10L, result.getDogId());
        assertEquals(2L, result.getAdminId());
        assertEquals("Controllo regolare", result.getNote());
        assertEquals("POSITIVO", result.getEsito());
    }
}
