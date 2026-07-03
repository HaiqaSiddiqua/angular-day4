import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskItemComponent } from '../task-item-component/task-item-component';
import { TaskService } from '../task'
import { Task } from '../task.model';

@Component({
  selector: 'app-task-list-component',
  standalone: true,
  imports: [TaskItemComponent, FormsModule],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.scss'
})
export class TaskListComponent implements OnInit {
  // Signals so zoneless change detection re-renders when these change.
  tasks = signal<Task[]>([]);
  newTaskTitle = signal('');
  newTaskPriority = signal(1);  // number default
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('Failed to load tasks. Is the backend running?');
        this.isLoading.set(false);
      }
    });
  }

  addTask() {
    if (this.newTaskTitle().trim() === '') return;
    this.errorMessage.set('');
    this.taskService.createTask({
      title: this.newTaskTitle(),
      description: '',
      priority: Number(this.newTaskPriority()),
      dueDate: null
    }).subscribe({
      next: (newTask: Task) => {
        this.tasks.update((tasks) => [...tasks, newTask]);
        this.newTaskTitle.set('');
        this.newTaskPriority.set(1);
      },
      error: (err: unknown) => {
        console.log('Create error:', err); 
        this.errorMessage.set('Failed to add task.');
      }
    });
  }

  onToggleComplete(taskId: number) {
    this.errorMessage.set('');
    const task = this.tasks().find((t: Task) => t.id === taskId);
    if (task) {
      this.taskService.toggleTask(task).subscribe({
        next: () => {
          this.tasks.update((tasks) =>
            tasks.map((t) =>
              t.id === taskId ? { ...t, completed: !t.completed } : t
            )
          );
        },
        error: (err: unknown) => {
          this.errorMessage.set('Failed to toggle task.');
        }
      });
    }
  }

  onDeleteTask(taskId: number) {
    this.errorMessage.set('');
    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks.update((tasks) => tasks.filter((t: Task) => t.id !== taskId));
      },
      error: (err: unknown) => {
        this.errorMessage.set('Failed to delete task.');
      }
    });
  }
}
