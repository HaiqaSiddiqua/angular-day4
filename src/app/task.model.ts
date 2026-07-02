export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: number;
  dueDate: string | null;
  createdAt: string;
}