import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Notificacion {
  type: 'tarea' | 'evento';
  id: number;
  title: string;
  date: string;
  status?: string;
  description?: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getNotifications(userId: number): Observable<{ notificaciones: Notificacion[] }> {
    return this.http.get<{ notificaciones: Notificacion[] }>(`${this.apiUrl}/get_notifications.php?user_id=${userId}`);
  }
}
