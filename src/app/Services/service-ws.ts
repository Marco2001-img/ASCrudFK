import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Departamento } from '../Entidades/Departamento';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceWS {

  constructor(private http : HttpClient){}

  url = 'http://localhost:8000/api/Departamento';
  private departamentoBuscado = new BehaviorSubject<Departamento[] | null>(null);
  departamentoBuscado$ = this.departamentoBuscado.asObservable();

  listarDeprtamento(){
    return this.http.get<Departamento[]>(this.url + "/listar");
  }

  guardarDepa(departamento : Departamento){
    return this.http.post<String>(this.url + "/guardar", departamento, {responseType : "text" as "json"});
  }

  editarDepa(departamento : Departamento){
    return this.http.put<String>(this.url + "/editar", departamento, {responseType : "text" as "json"});
  }

  buscarDepa(idDepartamento : number) : Observable<Departamento>{
    return this.http.get<Departamento>(`${this.url}/buscar/${idDepartamento}`);
  }

  eliminarDepa(idDepartamento : number) : Observable<String>{
    return this.http.delete(`${this.url}/eliminar/${idDepartamento}`, {responseType: "text"});
  }

  buscarPorNombre(nombre: string): Observable<Departamento> {
    return this.http.get<Departamento>(`${this.url}/buscarPorNombre/${nombre}`);
  }

  setDepartamentoBuscado(lista: Departamento[] | null) {
    this.departamentoBuscado.next(lista);
  }

}
