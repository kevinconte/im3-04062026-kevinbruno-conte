package com.pawperfect.pawperfect_backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "welfare_checks")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class WelfareCheck {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "dog_id", nullable = false)
    private Dog dog;

    @ManyToOne(optional = false)
    @JoinColumn(name = "admin_id", nullable = false)
    private User admin;

    @Column(name = "data_controllo", nullable = false)
    private LocalDate dataControllo;

    @Column(nullable = false)
    private String note;

    @Column(nullable = false)
    private String esito;

    // TODO: confermare se esito va mantenuto String o convertito in enum condiviso
    // di dominio
}
