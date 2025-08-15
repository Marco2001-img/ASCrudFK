package com.departamentoempleado.departamentoempleado.Dominio;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Empleados {
    @Id
    private int idEmpleados;
    
    private String  nombre;
    @Column(name = "APP" , columnDefinition = "NVARCHAR2(100)")
    private String aPaterno;
    @Column(name = "APM" , columnDefinition = "NVARCHAR2(100)")
    private String aMaterno;
    private int edad;
    private Long contacto;
    private String puesto;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name ="DEPARMENTO_ID")
    private Departamento departamentoId;

    public Empleados(){

    }

    public Empleados(int idEmpleados, String nombre, String aPaterno, String aMaterno, int edad, Long contacto,
            String puesto, Departamento departamentoId) {
        this.idEmpleados = idEmpleados;
        this.nombre = nombre;
        this.aPaterno = aPaterno;
        this.aMaterno = aMaterno;
        this.edad = edad;
        this.contacto = contacto;
        this.puesto = puesto;
        this.departamentoId = departamentoId;
    }

    public int getIdEmpleados() {
        return idEmpleados;
    }

    public void setIdEmpleados(int idEmpleados) {
        this.idEmpleados = idEmpleados;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getaPaterno() {
        return aPaterno;
    }

    public void setaPaterno(String aPaterno) {
        this.aPaterno = aPaterno;
    }

    public String getaMaterno() {
        return aMaterno;
    }

    public void setaMaterno(String aMaterno) {
        this.aMaterno = aMaterno;
    }

    public int getEdad() {
        return edad;
    }

    public void setEdad(int edad) {
        this.edad = edad;
    }

    public Long getContacto() {
        return contacto;
    }

    public void setContacto(Long contacto) {
        this.contacto = contacto;
    }

    public String getPuesto() {
        return puesto;
    }

    public void setPuesto(String puesto) {
        this.puesto = puesto;
    }

    public Departamento getDepartamentoId() {
        return departamentoId;
    }

    public void setDepartamentoId(Departamento departamentoId) {
        this.departamentoId = departamentoId;
    }

    @Override
    public String toString() {
        return "Empleados [idEmpleados=" + idEmpleados + ", nombre=" + nombre + ", aPaterno=" + aPaterno + ", aMaterno="
                + aMaterno + ", edad=" + edad + ", contacto=" + contacto + ", puesto=" + puesto + ", departamentoId="
                + departamentoId + "]";
    }

    






}
