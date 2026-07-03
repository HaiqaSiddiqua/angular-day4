import { Component } from '@angular/core';
import { TaskListComponent } from '../task-list-component/task-list-component';

@Component({
  selector: 'app-task-list-page',
  standalone: true,
  imports: [TaskListComponent],
  templateUrl: './task-list-page.html',
  styleUrl: './task-list-page.scss'
})
export class TaskListPageComponent {}