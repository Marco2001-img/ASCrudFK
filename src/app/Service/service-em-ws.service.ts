import { HttpClient,HttpParams  } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Empleados } from '../Entidades/Empleados';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ServiceEmWSService {

  private url = 'http://localhost:8000/api/Empleado';

  constructor(private http: HttpClient) {}

  listarEmpleados(): Observable<Empleados[]> {
    return this.http.get<Empleados[]>(this.url);
  }

  buscarEmpleado(id: number): Observable<Empleados> {
    return this.http.get<Empleados>(`${this.url}/${id}`);
  }

  guardarEmpleado(empleado: Empleados): Observable<string> {
    return this.http.post<string>(this.url, empleado, { responseType: 'text' as 'json' });
  }


  editarEmpleado(empleado: Empleados): Observable<string> {
    return this.http.put<string>(this.url, empleado, { responseType: 'text' as 'json' });
  }


  eliminarEmpleado(id: number): Observable<string> {
    return this.http.delete(`${this.url}/${id}`, { responseType: 'text' });
  }

  buscarPorPuesto(puesto: string): Observable<Empleados[]> {
    return this.http.get<Empleados[]>(`${this.url}/buscarPorPuesto/${puesto}`);
  }


}
