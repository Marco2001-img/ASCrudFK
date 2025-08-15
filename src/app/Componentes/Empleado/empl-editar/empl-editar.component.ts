import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Empleados } from '../../../Entidades/Empleados';
import { Departamento } from '../../../Entidades/Departamento';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceEmWSService } from '../../../Service/service-em-ws.service';
import { ServiceWS } from '../../../Services/service-ws';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empl-editar',
  imports: [FormsModule,CommonModule],
  templateUrl: './empl-editar.component.html',
  styleUrl: './empl-editar.component.css'
})
export class EmplEditarComponent implements OnInit{

  empleado: Empleados = new Empleados();
  departamentos: Departamento[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private empleadoService: ServiceEmWSService,
    private departamentoService: ServiceWS
  ) {}

  ngOnInit(): void {
  const idEmpleado = this.route.snapshot.paramMap.get('idEmpl');
  if (idEmpleado) {

    this.empleadoService.buscarEmpleado(+idEmpleado).subscribe(data => {
      this.empleado = data;
    });


    this.departamentoService.listarDeprtamento().subscribe(data => {
      this.departamentos = data;
    });
  }
}


  buscarEmpleado(id: number): void {
    this.empleadoService.buscarEmpleado(id).subscribe(data => {
      this.empleado = data;
      Swal.fire({
        title: 'Editar',
        icon: 'success',
        text: 'Información del empleado cargada',
        showConfirmButton: false,
        timer: 1500
      });
    });
  }

  listarDepartamentos(): void {
    this.departamentoService.listarDeprtamento().subscribe(data => {
      this.departamentos = data;
    });
  }

  editarEmpleado(): void {
    this.empleadoService.editarEmpleado(this.empleado).subscribe(data => {
      Swal.fire({
        title: 'Editado',
        icon: 'success',
        text: 'Empleado actualizado correctamente',
        showConfirmButton: false,
        timer: 1500
      });
      this.router.navigate(['listarEmpleado']);
    });
  }

}
