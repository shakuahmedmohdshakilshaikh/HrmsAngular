import { Routes } from '@angular/router';
import { AutoComplete } from './Components/auto-complete/auto-complete';

import { Menubar } from './Components/menubar/menubar';
import { Department } from './Components/department/department';
import { Role } from './Components/role/role';
import { Designation } from './Components/designation/designation';
import { Auth } from './Components/auth/auth';
import { Employee } from './Components/employee/employee';



export const routes: Routes = [

    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Auth },
    { path: 'register', component: Auth },
    { path: 'forgot-password', component: Auth },
    { path: 'menubar', component: Menubar },
    { path: 'autocomplete', component: AutoComplete },
    { path: 'departments', component: Department },
    { path: 'Role', component: Role },
    { path: 'designation', component: Designation },
    { path: 'employees', component: Employee },
];
