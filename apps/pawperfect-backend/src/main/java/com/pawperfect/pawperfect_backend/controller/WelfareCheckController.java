package com.pawperfect.pawperfect_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pawperfect.pawperfect_backend.DTO.WelfareCheckDTO;
import com.pawperfect.pawperfect_backend.DTO.WelfareCheckInputDTO;
import com.pawperfect.pawperfect_backend.Service.WelfareCheckService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/welfare-checks")
public class WelfareCheckController {

    private final WelfareCheckService welfareCheckService;

    public WelfareCheckController(WelfareCheckService welfareCheckService) {
        this.welfareCheckService = welfareCheckService;
    }

    @PostMapping
    public ResponseEntity<WelfareCheckDTO> createWelfareCheck(
            @Valid @RequestBody WelfareCheckInputDTO welfareCheckInputDTO) {
        WelfareCheckDTO createdWelfareCheck = welfareCheckService.createWelfareCheck(welfareCheckInputDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdWelfareCheck);
    }

    @GetMapping("/{dogId}")
    public ResponseEntity<List<WelfareCheckDTO>> getByDogId(@PathVariable Long dogId) {
        return ResponseEntity.ok(welfareCheckService.getWelfareChecksByDogId(dogId));
    }
}
