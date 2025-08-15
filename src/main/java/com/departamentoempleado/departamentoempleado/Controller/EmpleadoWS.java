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
import org.springframework.web.bind.annotation.RestController;

import com.departamentoempleado.departamentoempleado.Dominio.Empleados;
import com.departamentoempleado.departamentoempleado.Service.EmpleadoServiceImp;

@RestController
@RequestMapping(path = "api/Empleado")
@CrossOrigin(origins = "http://localhost:4200")
public class EmpleadoWS {

    @Autowired
    private EmpleadoServiceImp service;

    @GetMapping
    public ResponseEntity<?> listar(){
        List<Empleados> emps = service.listar();
        if(emps.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("no hay registro");
        }else{
            return ResponseEntity.ok(emps);
        }
    }

    @GetMapping(value = "/{idEmpleado}")
    public ResponseEntity<?> buscar(@PathVariable int idEmpleado){
        Empleados encontrado = service.buscar(idEmpleado);
        return ResponseEntity.ok(encontrado);
    }

    @PostMapping
    public ResponseEntity<?> guardar(@RequestBody Empleados empleados){
        service.guardar(empleados);
        return ResponseEntity.ok("guardado");
    }

    @PutMapping
    public ResponseEntity<?> editar(@RequestBody Empleados empleados){
        service.editar(empleados);
        return ResponseEntity.ok("editado exitosamente");
    }

    @DeleteMapping("/{idEmpleado}")
    public ResponseEntity<?> eliminar(@PathVariable int idEmpleado){
        service.eliminar(idEmpleado);
        return ResponseEntity.ok("se elimino");
    }

    @GetMapping(value = "/buscarPorPuesto/{puesto}")
    public ResponseEntity<?> buscarPorPuesto(@PathVariable String puesto){
        List<Empleados> emps = service.buscarPorPuesto(puesto);
        return ResponseEntity.ok(emps);
    }
    
}
