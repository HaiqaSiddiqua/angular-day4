import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../task.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-task-item-component', //this is your html tag name
  imports: [RouterLink],
  templateUrl: './task-item-component.html',
  styleUrl: './task-item-component.scss',
})
export class TaskItemComponent { 
  @Input() task!: Task;

  @Output() toggleComplete = new EventEmitter<number>();
  
  @Output() deleteTask = new EventEmitter<number>();  

  onToggle() {
    this.toggleComplete.emit(this.task.id);
  }

  onDelete() {
    this.deleteTask.emit(this.task.id); 
  }
  getPriorityLabel(): string {
  switch(this.task.priority) {
    case 0: return 'Low';
    case 1: return 'Medium';
    case 2: return 'High';
    default: return 'Unknown';
  }
}
}
