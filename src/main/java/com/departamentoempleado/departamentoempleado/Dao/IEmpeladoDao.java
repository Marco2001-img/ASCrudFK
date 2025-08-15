package com.departamentoempleado.departamentoempleado.Dao;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.departamentoempleado.departamentoempleado.Dominio.Empleados;

public interface IEmpeladoDao extends JpaRepository<Empleados,Integer>{
    @Query(value = "SELECT * FROM EMPLEADOS E WHERE UPPER(E.PUESTO) = UPPER(:puesto)", nativeQuery = true)
        public List<Empleados> findByPuesto(String puesto);
    
}
