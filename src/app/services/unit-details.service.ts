import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Unit {
  id: number;
  title: string;
  periodStart: string;
  periodEnd: string;
  status: string;
}

interface Note {
  id: number;
  topic: string;
  date: string;
  reminders: { text: string; percentage?: string }[];
  content: string;
  summaryTitle: string;
  summaryText: string;
}

@Injectable({
  providedIn: 'root'
})
export class UnitDetailsService {

  private baseUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getUnit(unitId: number): Observable<Unit> {
    return this.http.get<Unit>(`${this.baseUrl}/get_unit.php?unitId=${unitId}`);
  }

  getNotes(unitId: number): Observable<Note[]> {
    return this.http.get<Note[]>(`${this.baseUrl}/get_notes.php?unitId=${unitId}`);
  }

  createNote(note: {
  unitId: number;
  topic: string;
  content: string;
  summaryText: string;
  date: string;
}): Observable<any> {
  return this.http.post(`${this.baseUrl}/create_note.php`, note);
}

  deleteNote(noteId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete_note.php?noteId=${noteId}`);
  }

  updateUnit(unit: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/update_unit.php`, unit);
  }
}
