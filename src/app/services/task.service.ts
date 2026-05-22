import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Task {
  id?: number;
  user_id: number;
  curso_id: number;
  description: string;
  due_date: string;
  status: string;
  priority: string;
  materia?: string;
  editing?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getTasks(userId: number): Observable<Task[]> {
    return this.http.get<any>(`${this.apiUrl}/get_tasks.php?user_id=${userId}`).pipe(
      map((response: any) => {
        if (!response || !response.success || !Array.isArray(response.tasks)) return [];
        return response.tasks;
      })
    );
  }

  addTask(task: Task): Observable<any> {
    const payload = {
      user_id: task.user_id,
      curso_id: task.curso_id,
      title: task.description, // Usamos la descripción como título
      description: task.description,
      due_date: task.due_date,
      status: task.status,
      priority: task.priority
    };
    const headers = { 'Content-Type': 'application/json' };
    return this.http.post(`${this.apiUrl}/add_task.php`, payload, { headers });
  }

  updateTask(task: Task): Observable<any> {
    const payload = {
      id: task.id,
      user_id: task.user_id,
      curso_id: task.curso_id,
      title: task.description,
      description: task.description,
      due_date: task.due_date,
      status: task.status,
      priority: task.priority
    };
    const headers = { 'Content-Type': 'application/json' };
    return this.http.post(`${this.apiUrl}/update_task.php`, payload, { headers });
  }

  deleteTask(id: number, user_id: number): Observable<any> {
    const headers = { 'Content-Type': 'application/json' };
    return this.http.post(`${this.apiUrl}/delete_task.php`, { id, user_id }, { headers });
  }
}
