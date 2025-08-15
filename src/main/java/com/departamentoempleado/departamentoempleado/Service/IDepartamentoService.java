package com.departamentoempleado.departamentoempleado.Service;

import java.util.List;

import com.departamentoempleado.departamentoempleado.Dominio.Departamento;

public interface IDepartamentoService {
    public void guardar(Departamento departamento);
    public void editar(Departamento departamento);
    public void eliminar(int idDepartamento);
    public Departamento buscar(int idDepartamento);
    public List<Departamento> listar();

}

