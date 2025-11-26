import { Routes } from '@angular/router';
import { LoginComponent } from './login/login/login.component';
import { EmployeeListComponent } from './employees/employee-list/employee-list.component';
import { EmployeeAddComponent } from './employees/employee-add/employee-add.component';
import { EmployeeEditComponent } from './employees/employee-edit/employee-edit.component';
import { EmployeeViewComponent } from './employees/employee-view/employee-view.component';
import { AuditComponent } from './audit/audit/audit.component';


export const routes: Routes = [
  { path: '', component: LoginComponent },

  { path: 'employees', component: EmployeeListComponent },
  { path: 'employees/add', component: EmployeeAddComponent },
  { path: 'employees/edit/:id', component: EmployeeEditComponent },
  { path: 'employees/view/:id', component: EmployeeViewComponent },

  { path: 'audit', component: AuditComponent },

  { path: '**', redirectTo: '' }
];
