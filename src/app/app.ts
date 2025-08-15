import { ServiceWS } from './Services/service-ws';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { Departamento } from './Entidades/Departamento';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DepaEmpleadoApp');

  //constructor
  constructor(private router :  Router,private service: ServiceWS){}
  nombre: string = '';
  resultado: string = '';

  depa: Departamento = new Departamento();
  depas: Departamento[] = [];

  listarDepa(){
    this.router.navigate(['listarD']);
  }

  guardarDepa(){
    this.router.navigate(['guardarD']);
  }

  listarEmpleado()
  {
    this.router.navigate(['listarEmpleado']);
  }

  guardarEmpleado()
  {
    this.router.navigate(['guardarEmpleado']);
  }

  buscar() {
  this.service.buscarPorNombre(this.nombre).subscribe({
    next: (data) => {
      this.service.setDepartamentoBuscado([data]);
    },
    error: (err) => {
      this.service.setDepartamentoBuscado([]);
    }
  });
}

    limpiar() {
    this.nombre = '';
    this.resultado = '';
    this.depas = [];
  }
}
