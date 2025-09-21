package com.entrevistas.service;

import com.entrevistas.domain.Entrevista;
import com.entrevistas.repository.EntrevistaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class EntrevistaService {

    private final EntrevistaRepository entrevistaRepository;

    public List<Entrevista> buscarTodas() {
        return entrevistaRepository.findByFueEliminadaFalse();
    }

    public Entrevista guardar(Entrevista entrevista) {
        validarEntrevista(entrevista);
        return entrevistaRepository.save(entrevista);
    }

    private void validarEntrevista(Entrevista entrevista) {
        if (entrevista == null)
            throw new IllegalArgumentException("La entrevista no puede ser null");

        validarNombreEntrevistado(entrevista.getNombreEntrevistado());
        validarFecha(entrevista.getFechaPactada());
        validarResumen(entrevista.getResumen());
    }

    private void validarNombreEntrevistado(String nombre) {
        if (nombre == null)
            throw new IllegalArgumentException("El nombre del entrevistado no puede ser null");

        if (nombre.matches(".*\\d.*"))
            throw new IllegalArgumentException("El nombre del entrevistado contiene números");

        if (nombre.length() > 100)
            throw new IllegalArgumentException("El nombre del entrevistado contiene más de 100 caracteres");

        if (nombre.length() < 3)
            throw new IllegalArgumentException("El nombre del entrevistado contiene menos de 3 caracteres");
    }

    private void validarFecha(LocalDateTime fecha) {
        if (fecha == null)
            throw new IllegalArgumentException("La fecha pactada es obligatoria");

        if (entrevistaRepository.existsByFechaPactada(fecha))
            throw new IllegalArgumentException("Ya existe una entrevista para esa fecha y hora");

        if (fecha.isBefore(LocalDateTime.now()))
            throw new IllegalArgumentException("La fecha pactada no puede ser en el pasado");
    }

    private void validarResumen(String resumen) {
        if (resumen != null && resumen.length() > 400)
            throw new IllegalArgumentException("El resumen tiene más de 400 caracteres");
    }

    public Entrevista eliminar(Integer id) {
        if (id == null)
            throw new IllegalArgumentException("El id es nulo");

        if (entrevistaRepository.findById(id).isEmpty())
            throw new IllegalArgumentException("El id de la entrevista no existe en la base de datos");

        Entrevista entrevistaAEliminar = entrevistaRepository.findById(id).get();
        entrevistaAEliminar.setFueEliminada(true);
        return entrevistaRepository.save(entrevistaAEliminar);
    }
}
