import { Routes } from '@angular/router';
import { TaskListPageComponent } from './task-list-page/task-list-page';
import { TaskDetailComponent } from './task-detail/task-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskListPageComponent },
  { path: 'tasks/:id', component: TaskDetailComponent },
];