package com.departamentoempleado.departamentoempleado.Service;

import java.util.List;


import com.departamentoempleado.departamentoempleado.Dominio.Empleados;

public interface IEmpeladoService {
     public void guardar(Empleados empleados);
    public void editar(Empleados empleados);
    public void eliminar(int idEmpleado);
    public Empleados buscar(int idEmpleado);
    public List<Empleados> listar();
}
