import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { TaskService } from '../task';
import { Task } from '../task.model';


@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss'
})
export class TaskDetailComponent implements OnInit {
  task!: Task;
  errorMessage: string = '';

  form!: FormGroup;

  constructor(
  private fb: FormBuilder,         
  private route: ActivatedRoute,
  private router: Router,
  private taskService: TaskService
  ) {
  
  this.form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    description: [''],
    priority: ['', Validators.required],
    dueDate: ['']
  });
  }

  ngOnInit() {
    // Read the :id from the URL — it comes as a STRING so convert to number
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.taskService.getTaskById(id).subscribe({
      next: (task: Task) => {
        this.task = task;
        console.log('Task priority from API:', task.priority);
        this.form.patchValue({
          title: task.title,
          description: task.description,
          priority: task.priority,
          dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
        });
      },
      error: () => {
        this.errorMessage = 'Failed to load task.';
      }
    });
  }

  onSave() {
  if (this.form.invalid) return;

  const updatePayload = {
    title: this.form.value.title!,
    description: this.form.value.description ?? '',
    completed: this.task.completed,        // keep existing completed status
    priority: Number(this.form.value.priority),
    dueDate: this.form.value.dueDate || null
  };

  this.taskService.updateTask(this.task.id, updatePayload).subscribe({
    next: () => this.router.navigate(['/tasks']),
    error: () => {
      this.errorMessage = 'Failed to update task.';
    }
  });
}

}