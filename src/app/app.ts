import { Component } from '@angular/core';
import { TaskListComponent } from './task-list-component/task-list-component';
import { RouterLink, RouterOutlet } from "@angular/router"; // adjust path to match your actual file name


@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [TaskListComponent, RouterOutlet, RouterLink],
   imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  name: string = 'Haiqa';     
  role: string = 'Developer';
  currentHour: number = new Date().getHours();

  getGreeting(): string {
    if (this.currentHour < 12) {
      return 'Good morning';
    } else if (this.currentHour < 18) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  }
}