package com.entrevistas.repository;

import com.entrevistas.domain.Entrevista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface EntrevistaRepository extends JpaRepository<Entrevista, Integer> {
    boolean existsByFechaPactada(LocalDateTime fecha);

    List<Entrevista> findByFueEliminadaFalse();
}
