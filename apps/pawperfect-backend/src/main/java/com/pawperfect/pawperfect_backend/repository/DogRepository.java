package com.pawperfect.pawperfect_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.pawperfect.pawperfect_backend.entity.Dog;
import com.pawperfect.pawperfect_backend.entity.Dog.DogStatus;

public interface DogRepository extends JpaRepository<Dog, Long> {

    List<Dog> findByStato(DogStatus stato);

    @Modifying
    @Query("UPDATE Dog d SET d.adoptedBy = null, d.adoptionDate = null WHERE d.adoptedBy.id = :userId")
    int unlinkAdoptionsByUserId(@Param("userId") Long userId);
}