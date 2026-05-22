import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CalendarEvent {
  id?: number;
  title: string;
  date: string; // formato YYYY-MM-DD
  description: string;
  user_id?: number;
}

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getEvents(userId: number): Observable<CalendarEvent[]> {
    return this.http.get<CalendarEvent[]>(`${this.apiUrl}/get_events.php?user_id=${userId}`);
  }

  addEvent(event: CalendarEvent): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_event.php`, event);
  }

  updateEvent(event: CalendarEvent): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_event.php`, event);
  }

  deleteEvent(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/delete_event.php`, { id });
  }
}
