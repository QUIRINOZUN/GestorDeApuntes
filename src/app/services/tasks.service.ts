// src/app/services/task.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  obtenerTareas() {
    return this.http.get(this.apiUrl);
  }

  eliminarTarea(id: number) {
    return this.http.post('http://localhost/quirinotesphp', { id });
  }
}
