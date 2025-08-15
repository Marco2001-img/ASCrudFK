package com.departamentoempleado.departamentoempleado.Dao;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.departamentoempleado.departamentoempleado.Dominio.Departamento;

@Repository
public interface IDepartamento extends JpaRepository<Departamento,Integer> {
    public Departamento findByNombreIgnoreCaseContaining(String nombre);
}
