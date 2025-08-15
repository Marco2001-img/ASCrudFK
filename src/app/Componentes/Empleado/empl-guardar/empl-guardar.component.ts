import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Empleados } from '../../../Entidades/Empleados';
import { Router } from '@angular/router';
import { ServiceEmWSService } from '../../../Service/service-em-ws.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Departamento } from '../../../Entidades/Departamento';
import { ServiceWS } from '../../../Services/service-ws';

@Component({
  selector: 'app-empl-guardar',
  imports: [FormsModule, CommonModule],
  templateUrl: './empl-guardar.component.html',
  styleUrl: './empl-guardar.component.css',
})
export class EmplGuardarComponent implements OnInit {
  constructor(private router: Router, private service: ServiceEmWSService, private serviceDe: ServiceWS) {}

  empleado: Empleados = new Empleados();
  departamentos: Departamento[] = [];

  ngOnInit(): void {
    this.cargarDepartamentos();
  }

  cargarDepartamentos() {
    this.serviceDe.listarDeprtamento().subscribe(
      (data) => {
        this.departamentos = data;
      },
      (error) => {
        console.error('Error al cargar departamentos', error);
      }
    );
  }

  guardar() {
    this.service.guardarEmpleado(this.empleado).subscribe((data) => {
      Swal.fire({
        icon: 'success',
        title: 'Guardar',
        text: JSON.stringify(data),
        showConfirmButton: false,
        timer: 2500,
      });
      this.router.navigate(['listarEmpleado']);
    });
  }
}
