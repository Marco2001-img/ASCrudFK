import { Component } from '@angular/core';
import { ServiceWS } from '../../../Services/service-ws';
import { Departamento } from '../../../Entidades/Departamento';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-depa-guardar',
  imports: [FormsModule],
  templateUrl: './depa-guardar.html',
  styleUrl: './depa-guardar.css'
})
export class DepaGuardar {

  constructor(private router : Router, private service : ServiceWS){}

  depa : Departamento = new Departamento();

  guardar(){
    this.service.guardarDepa(this.depa).subscribe(data=>{
      Swal.fire({
        icon : "success",
        title : "guardar",
        text : JSON.stringify(data),
        showConfirmButton : false,
        timer : 2500
      });
      this.router.navigate(['listarD']);
    })
  }

}
