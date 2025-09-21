package com.entrevistas.web.controller.rest;

import com.entrevistas.domain.Entrevista;
import com.entrevistas.service.EntrevistaService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/entrevistas")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class EntrevistaRestController {

    private final EntrevistaService entrevistaService;

    @GetMapping
    public ResponseEntity<List<Entrevista>> buscarTodas() {
        return ResponseEntity.ok(entrevistaService.buscarTodas());
    }

    @PostMapping
    public ResponseEntity<Entrevista> guardar(@RequestBody Entrevista entrevista) {
        Entrevista guardada = entrevistaService.guardar(entrevista);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardada);
    }

    @DeleteMapping("/{idEntrevista}")
    public ResponseEntity<Entrevista> eliminar(@PathVariable Integer idEntrevista) {
        Entrevista eliminada = entrevistaService.eliminar(idEntrevista);
        return ResponseEntity.ok(eliminada);
    }
}
