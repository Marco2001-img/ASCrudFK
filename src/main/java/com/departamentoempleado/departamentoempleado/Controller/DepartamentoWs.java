package com.departamentoempleado.departamentoempleado.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.departamentoempleado.departamentoempleado.Dominio.Departamento;
import com.departamentoempleado.departamentoempleado.Service.DepartamentoServiceImp;

@RestController
@RequestMapping(path = "api/Departamento")
@CrossOrigin(origins = "http://localhost:4200")
public class DepartamentoWs {

    @Autowired
    private DepartamentoServiceImp service;

    @GetMapping(value = "listar")
    public ResponseEntity<?> listar() {
        List<Departamento> depas = service.listar();
        if (depas.isEmpty()) {
            return ResponseEntity.ofNullable("no hay registros");
        } else {
            return ResponseEntity.ok(depas);
        }
    }

    @PostMapping(value = "guardar")
    public ResponseEntity<String> guardar(@RequestBody Departamento departamento) {
        service.guardar(departamento);
        return ResponseEntity.ok("departamento guardado ");
    }

    @GetMapping(value = "buscar/{idDepartamento}")
    public ResponseEntity<Departamento> buscar(@PathVariable int idDepartamento) {
        Departamento encontrado = service.buscar(idDepartamento);
        return ResponseEntity.ok(encontrado);
    }

    @PutMapping(value = "editar")
    public ResponseEntity<String> editar(@RequestBody Departamento departamento) {
        service.editar(departamento);
        return ResponseEntity.ok("actualizado");
    }

    @DeleteMapping(value = "eliminar/{id}")
    public ResponseEntity<String> eliminar(@PathVariable("id") int idDepartamento) {
        service.eliminar(idDepartamento);
        return ResponseEntity.ok("el registro se elimino");
    }

    @GetMapping(value = "buscarPorNombre/{nombre}")
    public ResponseEntity<?> buscarPorNombre(@PathVariable String nombre) {
        Departamento encontrado = service.buscarPorNombre(nombre);
        if (encontrado == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("No existe registro");
        } else {
            // Devuelve directamente el objeto Departamento (será convertido a JSON)
            return ResponseEntity.ok(encontrado);
        }
    }

}
