import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Task } from './task.model';


@Injectable({
providedIn: 'root'
})
export class TaskService {
    
  private apiUrl = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}`).pipe(
      catchError(err => throwError(() => err))
    );
  }

  createTask(task: { title: string; description: string; priority: number; dueDate: null }): Observable<Task> {
  return this.http.post<Task>(`${this.apiUrl}`, task).pipe(  // 👈 just apiUrl, no extra path
    catchError(err => throwError(() => err))
  );
}

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe( 
      catchError(err => throwError(() => err))
    );
  }

  toggleTask(task: Task): Observable<Task> {
    return this.http.patch<Task>(`${this.apiUrl}/${task.id}/toggle`, {}
     ).pipe(
      catchError(err => throwError(() => err))
    );
  }

  getTaskById(id: number): Observable<Task> {
  return this.http.get<Task>(`${this.apiUrl}/${id}/fetch`).pipe(
    catchError(err => throwError(() => err))
  );
}

updateTask(id: number, dto: { title: string; description: string; completed: boolean; priority: number; dueDate: string | null }): Observable<Task> {
  return this.http.put<Task>(`${this.apiUrl}/${id}/update`, dto).pipe(
    catchError(err => throwError(() => err))
  );
}
}
