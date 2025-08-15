import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Empleados } from '../../../Entidades/Empleados';
import { ServiceWS } from '../../../Services/service-ws';
import { ServiceEmWSService } from '../../../Service/service-em-ws.service';
import { Departamento } from '../../../Entidades/Departamento';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-empl-listar',
  imports: [FormsModule],
  templateUrl: './empl-listar.component.html',
  styleUrl: './empl-listar.component.css'
})
export class EmplListarComponent implements OnInit {
  empleados!: Empleados[];
  departamentos!: Departamento[];
  puestoBusqueda: string = '';


  constructor(
    private router: Router,
    private empleadoService: ServiceEmWSService,
    private departamentoService: ServiceWS
  ) {}

  ngOnInit(): void {
    this.listarEmpleados();
    this.listarDepartamentos();
  }

  listarEmpleados() {
    this.empleadoService.listarEmpleados().subscribe({
      next: data => {
        console.log('Empleados recibidos:', data);
        this.empleados = data;
      },
      error: err => {
        console.error('Error al listar empleados:', err);
      }
    });
  }

  listarDepartamentos() {
    this.departamentoService.listarDeprtamento().subscribe({
      next: data => {
        console.log('Departamentos recibidos:', data);
        this.departamentos = data;
      },
      error: err => {
        console.error('Error al listar departamentos:', err);
      }
    });
  }

  editarEmpleado(empleado: Empleados) {
    this.router.navigate(['editarEmpleado', empleado.idEmpleados]);
  }

  eliminarEmpleado(idEmpleado: number) {
    Swal.fire({
      title: 'Seguro que quiere eliminar el registro?',
      text: "Este movimiento no se puede revertir!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Si, eliminalo!',
    }).then((result) => {
      if (result.isConfirmed) {
        this.empleadoService.eliminarEmpleado(idEmpleado).subscribe({
          next: data => {
            Swal.fire({
              title: 'Eliminado!',
              text: JSON.stringify(data),
              icon: 'success',
            });
            this.listarEmpleados();
          },
          error: err => {
            Swal.fire({
              title: 'Error',
              text: 'No se pudo eliminar el empleado',
              icon: 'error'
            });
            console.error(err);
          }
        });
      } else if (result.isDismissed) {
        Swal.fire("La eliminacion fue cancelada", " ", "info");
      }
    });
  }

  buscarPorPuesto() {
  const puesto = this.puestoBusqueda.trim();

  if (!puesto) {
    Swal.fire("Campo vacío", "Ingresa un puesto para buscar", "warning");
    return;
  }

  this.empleadoService.buscarPorPuesto(puesto).subscribe({
    next: data => {
      this.empleados = data;
    },
    error: err => {
      console.error("Error al buscar por puesto:", err);
      Swal.fire("Error", "No se encontraron empleados con ese puesto", "error");
    }
  });
}



}
