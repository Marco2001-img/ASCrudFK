import { Departamento } from "./Departamento";

export class Empleados {
  idEmpleados!: number;
  nombre!: string;
  aPaterno!: string;
  aMaterno!: string;
  edad!: number;
  contacto!: number;
  puesto!: string;
  departamentoId!: Departamento;
}
