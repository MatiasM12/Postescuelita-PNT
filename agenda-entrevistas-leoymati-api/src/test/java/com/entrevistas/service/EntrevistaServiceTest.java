package com.entrevistas.service;

import com.entrevistas.EntrevistasApplicationTests;
import com.entrevistas.domain.Entrevista;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@RequiredArgsConstructor
public class EntrevistaServiceTest extends EntrevistasApplicationTests {

    private final EntrevistaService entrevistaService;
    private final EntityManager entityManager;
    private static final LocalDateTime FECHA_FUTURA = LocalDateTime.of(3030, 1, 1, 10, 0);

    // Tests para buscar entrevistas
    @Test
    public void buscarTodas_conEntrevistas_retornaListaConEntrevistas(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Juan","Entrevista de prueba",false,false);

        entityManager.persist(entrevista);
        entityManager.flush();

        List<Entrevista> entrevistas = entrevistaService.buscarTodas();

        assertThat(entrevistas).isNotEmpty();
    }

    @Test
    public void buscarTodas_sinEnetrevistas_retornaListaVacia(){
        List<Entrevista> entrevistas = entrevistaService.buscarTodas();

        assertThat(entrevistas).isEmpty();
    }

    // Tests para guardar entrevistas
    @Test
    public void guardar_nombreEntrevistadoNull_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,null,"Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("El nombre del entrevistado no puede ser null");
    }

    @Test
    public void guardar_nombreEntrevistadoConNumero_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Juan123","Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("El nombre del entrevistado contiene números");
    }

    @Test
    public void guardar_nombreEntrevistadoExcedeLimiteCaracteres_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"JuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuanJuann","Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("El nombre del entrevistado contiene más de 100 caracteres");
    }

    @Test
    public void guardar_nombreEntrevistadoNoCumpleMinimoCaracteres_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Ju","Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("El nombre del entrevistado contiene menos de 3 caracteres");
    }

    @Test
    public void guardar_fechaPactadaNull_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,null,"Juan","Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("La fecha pactada es obligatoria");
    }

    @Test
    public void guardar_fechaPactadaAnteriorAHoy_lanzaExcepcion(){
        LocalDateTime fechaPasada = LocalDateTime.of(2020, 1, 1, 10, 0);
        Entrevista entrevista = new Entrevista(null,fechaPasada,"Juan","Entrevista de prueba",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("La fecha pactada no puede ser en el pasado");
    }

    @Test
    public void guardar_resumenLargo_lanzaExcepcion(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Juan","Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tempor ex eget dolor venenatis blandit ut sed diam. Sed vel libero sit amet augue volutpat porta. Nunc diam velit, tincidunt et iaculis a, iaculis a ante. Fusce feugiat quam vitae dolor eleifend egestas. Duis non congue massa. Aliquam vel nisi eu lectus mattis rhoncus ut eget metus. Integer volutpat turpis sit amet nibh congue tincidunt. 123",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(entrevista))
                .withMessage("El resumen tiene más de 400 caracteres");
    }

    @Test
    public void guardar_entrevistaConResumenNull_retonaEntrevistaGuardada(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Juan",null,false,false);

        Entrevista entrevistaGuardada = entrevistaService.guardar(entrevista);

        assertThat(entrevistaGuardada.getId()).isNotNull();
        assertThat(entrevista.getNombreEntrevistado()).isEqualTo(entrevistaGuardada.getNombreEntrevistado());
        assertThat(entrevista.getFechaPactada()).isEqualTo(entrevistaGuardada.getFechaPactada());
        assertThat(entrevista.isFueRealizada()).isEqualTo(entrevistaGuardada.isFueRealizada());
    }

    @Test
    public void guardar_entrevistaNull_lanzaExcepcion(){

        assertThatExceptionOfType(IllegalArgumentException.class).
                isThrownBy(()-> entrevistaService.guardar(null))
                .withMessage("La entrevista no puede ser null");
    }

    @Test
    public void guardar_entrevistaConDatosValidos_retonaEntrevistaGuardada(){
        Entrevista entrevista = new Entrevista(null,FECHA_FUTURA,"Juan","Entrevista de prueba",false,false);

        Entrevista entrevistaGuardada = entrevistaService.guardar(entrevista);

        assertEquals(entrevista.getClass(), entrevistaGuardada.getClass());
    }

    @Test
    public void guardar_entrevistaConFechaYaOcupada_lanzaExcepcion() {
        Entrevista primera = new Entrevista(null,FECHA_FUTURA,"Juan Pérez","Entrevista inicial",false,false);

        entrevistaService.guardar(primera);

        Entrevista segunda = new Entrevista(null,FECHA_FUTURA,"María López","Entrevista técnica",false,false);

        assertThatExceptionOfType(IllegalArgumentException.class)
                .isThrownBy(() -> entrevistaService.guardar(segunda))
                .withMessage("Ya existe una entrevista para esa fecha y hora");
    }

    // Tests para eliminar entrevistas
    @Test
    public void eliminar_conIdInexistente_lanzaExcepcion(){
        Integer idInexistente = 1999999999;

        assertThatExceptionOfType(IllegalArgumentException.class)
                .isThrownBy(() -> entrevistaService.eliminar(idInexistente))
                .withMessage("El id de la entrevista no existe en la base de datos");
    }

    @Test
    public void eliminar_conIdNull_lanzaExcepcion(){

        assertThatExceptionOfType(IllegalArgumentException.class)
                .isThrownBy(() -> entrevistaService.eliminar(null))
                .withMessage("El id es nulo");
    }

    @Test
    public void eliminar_conIdValido_retornaEntrevistaEliminada(){
        Entrevista entrevistaAEliminar = new Entrevista(null,FECHA_FUTURA,"Juan Pérez","Entrevista inicial",false,false);
        entrevistaService.guardar(entrevistaAEliminar);

        Entrevista entrevistaEliminada = entrevistaService.eliminar(entrevistaAEliminar.getId());

        assertEquals(entrevistaAEliminar.getId(), entrevistaEliminada.getId());
        assertTrue(entrevistaEliminada.isFueEliminada());
    }

}
