package com.departamentoempleado.departamentoempleado.Dominio;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table
public class Departamento {
    @Id
    private int idDepartamento;
    private String nombre;

    @OneToMany(mappedBy = "departamentoId", cascade = CascadeType.ALL)
    List<Empleados> list = new ArrayList<>();

    public Departamento(){

    }

    public Departamento(int idDepartamento, String nombre) {
        this.idDepartamento = idDepartamento;
        this.nombre = nombre;
    }

    public int getIdDepartamento() {
        return idDepartamento;
    }

    public void setIdDepartamento(int idDepartamento) {
        this.idDepartamento = idDepartamento;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    @Override
    public String toString() {
        return "Departamento [idDepartamento=" + idDepartamento + ", nombre=" + nombre +"]";
    }
}