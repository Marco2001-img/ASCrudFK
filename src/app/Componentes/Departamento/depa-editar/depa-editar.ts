import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceWS } from '../../../Services/service-ws';
import { Departamento } from '../../../Entidades/Departamento';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-depa-editar',
  imports: [FormsModule],
  templateUrl: './depa-editar.html',
  styleUrl: './depa-editar.css'
})
export class DepaEditar implements OnInit{
  constructor(private router : Router, private service : ServiceWS,
    private route : ActivatedRoute
  ){}

  depa : Departamento = new Departamento();

  ngOnInit(): void {
    const idDepartamento = this.route.snapshot.paramMap.get('idDepartamento');
    if(idDepartamento){
      this.buscar(Number(idDepartamento));
    }
  }

  buscar(idDepartamento : number){
    this.service.buscarDepa(idDepartamento).subscribe(data =>{
      this.depa = data;
      Swal.fire({
        title : "Editar",
        icon : "success",
        text : "Informacion cargada",
        showConfirmButton: false,
        timer: 1500
      })
    })
  }

  editar(){
    this.service.editarDepa(this.depa).subscribe(data=>{
      Swal.fire({
        title : "Editar",
        icon : "success",
        text : JSON.stringify(data),
        showConfirmButton: false,
        timer: 1500
      });
      this.router.navigate(['listarD']);
    })
  }

}
