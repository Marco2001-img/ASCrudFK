package com.departamentoempleado.departamentoempleado.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.departamentoempleado.departamentoempleado.Dao.IDepartamento;
import com.departamentoempleado.departamentoempleado.Dominio.Departamento;

@Service
public class DepartamentoServiceImp implements IDepartamentoService {
    @Autowired
    private IDepartamento dao;

    @Override
    public void guardar(Departamento departamento) {
       dao.save(departamento);
    }

    @Override
    public void editar(Departamento departamento) {
      dao.save(departamento);
    }

    @Override
    public void eliminar(int idDepartamento) {
       dao.deleteById(idDepartamento);
    }

    @Override
    public Departamento buscar(int idDepartamento) {
        return dao.findById(idDepartamento).orElse(null);
    }

    @Override
    public List<Departamento> listar() {
        return dao.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public Departamento buscarPorNombre(String nombre){
        return dao.findByNombreIgnoreCaseContaining(nombre);
    }
}