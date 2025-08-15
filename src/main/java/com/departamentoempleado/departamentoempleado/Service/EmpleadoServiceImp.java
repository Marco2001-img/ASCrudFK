package com.departamentoempleado.departamentoempleado.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.departamentoempleado.departamentoempleado.Dao.IEmpeladoDao;
import com.departamentoempleado.departamentoempleado.Dominio.Empleados;

@Service
public class EmpleadoServiceImp implements IEmpeladoService{
    @Autowired
    private IEmpeladoDao dao;

    @Override
    public void guardar(Empleados empleados) {
       dao.save(empleados);
    }

    @Override
    public void editar(Empleados empleados) {
       dao.save(empleados);
    }

    @Override
    public void eliminar(int idEmpleado) {
      dao.deleteById(idEmpleado);
    }

    @Override
    public Empleados buscar(int idEmpleado) {
       return dao.findById(idEmpleado).orElse(null);
    }

    @Override
    public List<Empleados> listar() {
        return dao.findAll(Sort.by(Sort.Direction.ASC, "nombre"));
    }

    public List<Empleados> buscarPorPuesto(String puesto){
        return dao.findByPuesto(puesto);
    }

    
    
}
