import { Routes } from '@angular/router';
import { AutoComplete } from './Components/auto-complete/auto-complete';
import { Input } from './input/input';
import { Menubar } from './Components/menubar/menubar';
import { Department } from './Components/department/department';
import { Role } from './Components/role/role';


export const routes: Routes = [
    {path:'', redirectTo:'menubar', pathMatch:'full'},
    {path:'inputs', component: Input},
    {path:'menubar', component: Menubar},
    {path:'autocomplete', component: AutoComplete},
   {path:'inputs', component: Input},
   { path: 'departments', component: Department },
   { path: 'Role', component: Role }
];
