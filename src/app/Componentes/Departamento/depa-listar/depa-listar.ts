import { Component, OnInit } from '@angular/core';
import { ServiceWS } from '../../../Services/service-ws';
import { Departamento } from '../../../Entidades/Departamento';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-depa-listar',
  imports: [CommonModule],
  templateUrl: './depa-listar.html',
  styleUrl: './depa-listar.css'
})
export class DepaListar implements OnInit{

  constructor(private router : Router, private service : ServiceWS){}
  private busquedaSub!: Subscription;
  depa : Departamento = new Departamento();
  depas: Departamento[] = [];

  ngOnInit(): void {
  this.busquedaSub = this.service.departamentoBuscado$.subscribe((res) => {
    if (res !== null) {
      this.depas = res;
    } else {
      this.listarDepas();
    }
  });
}

  ngOnDestroy(): void {
    if (this.busquedaSub) {
      this.busquedaSub.unsubscribe();
    }
  }


  listarDepas(){
    this.service.listarDeprtamento().subscribe(data =>{
      console.log('Datos recibidos:', data);
      this.depas = data
    }, error => {
    console.error('Error al listar departamentos:', error);
  })
  }

  editarButon(depa : Departamento){
    this.router.navigate(['editarD', depa.idDepartamento]);
  }

  eliminarButtom(idDepartamento : number) {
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
        this.service.eliminarDepa(idDepartamento).subscribe(data =>{
        Swal.fire({
          title: 'Eliminado!',
          text: JSON.stringify(data),
          icon: 'success',
        });
        this.listarDepas();
      });
    }else if(result.isDismissed){
      Swal.fire("La eliminacion fue cancelada", " " , "info");
    }
  });
  }

  trackByDepaId(index: number, depa: Departamento): number {
  return depa.idDepartamento;
}


}

