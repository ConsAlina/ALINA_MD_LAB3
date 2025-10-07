import { Routes } from '@angular/router';
import { TaskForm } from './task-form/task-form.component';
import { TaskList } from './task-list/task-list.component';
import { Summary } from './summary/summary.component';

export const routes: Routes = [
  { path: 'form', component: TaskForm },
  { path: 'list', component: TaskList },
  { path: 'summary', component: Summary },
  { path: '', redirectTo: '/form', pathMatch: 'full' }
];