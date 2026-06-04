package com.pawperfect.pawperfect_backend.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "dogs")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Dog {

    // Taglia standard usata nel gestionale e nei filtri frontend.
    public enum DogSize {
        XS, S, M, L, XL
    }

    // Stato del cane nel percorso di adozione.
    public enum DogStatus {
        AVAILABLE, TEMPORARILY_UNAVAILABLE, ADOPTED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "canile")
    private String canile;

    @Column(name = "nome", nullable = false)
    private String nome;

    @Column(name = "razza", nullable = false)
    private String razza;

    @Column(name = "eta", nullable = false)
    private Integer eta;

    @Enumerated(EnumType.STRING)
    @Column(name = "taglia", nullable = false)
    private DogSize taglia;

    @Column(name = "carattere", nullable = false, length = 1000)
    private String carattere;

    @Column(name = "bambini_ok", nullable = false)
    private Boolean bambiniOk;

    @Column(name = "animali_ok", nullable = false)
    private Boolean animaliOk;

    @Column(name = "esperienza_required", nullable = false)
    private Boolean esperienzaRequired;

    @Column(name = "hours_needed", nullable = false)
    private Integer hoursNeeded;

    @Enumerated(EnumType.STRING)
    @Column(name = "stato", nullable = false)
    private DogStatus stato;

    // Relazione opzionale: valorizzata solo quando il cane viene adottato.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "adopted_by_user_id")
    private User adoptedBy;

    @Column(name = "adoption_date")
    private LocalDate adoptionDate;

    @Column(name = "image_url")
    private String imageUrl;
}