import { Routes } from '@angular/router';
import { DepaListar } from './Componentes/Departamento/depa-listar/depa-listar';
import { DepaGuardar } from './Componentes/Departamento/depa-guardar/depa-guardar';
import { DepaEditar } from './Componentes/Departamento/depa-editar/depa-editar';
import { EmplListarComponent } from './Componentes/Empleado/empl-listar/empl-listar.component';
import { EmplEditarComponent } from './Componentes/Empleado/empl-editar/empl-editar.component';
import { EmplGuardarComponent } from './Componentes/Empleado/empl-guardar/empl-guardar.component';

export const routes: Routes = [
  //DEPARTAMENTO
  {path : 'listarD', component : DepaListar},
  {path : 'guardarD', component : DepaGuardar},
  {path : 'editarD/:idDepartamento', component : DepaEditar},
  //EMPLEADO
  {path: 'listarEmpleado', component:EmplListarComponent},
  {path: 'editarEmpleado/:idEmpl', component:EmplEditarComponent},
  {path: 'guardarEmpleado', component:EmplGuardarComponent}

];
