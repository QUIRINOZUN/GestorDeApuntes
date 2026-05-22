import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Note } from '../models/note.model';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getNotes(unitId: number): Observable<Note[]> {
    return this.http.get<{ notas: any[] }>(`${this.apiUrl}/get_notes.php?unit_id=${unitId}`)
      .pipe(
        map(res => Array.isArray(res.notas)
          ? res.notas.map((note: any): Note => ({
              ...note,
              reminders: note.key_concepts ? String(note.key_concepts) : '',
              keyConcepts: note.key_concepts
            }))
          : [])
      );
  }

  // Convierte reminders a key_concepts string antes de enviar al backend
  private mapNoteForSave(note: Note): any {
    return {
      ...note,
      key_concepts: note.reminders || '',
      reminders: undefined // No enviar reminders al backend
    };
  }

  getNotesByCourse(courseId: number): Observable<{ notas: Note[] }> {
    return this.http.get<{ notas: any[] }>(`${this.apiUrl}/get_notes.php?course_id=${courseId}`)
      .pipe(
        map(res => {
          if (Array.isArray(res.notas)) {
            res.notas = res.notas.map((note: any): Note => ({
              ...note,
              unit_id: note.unit_id ?? note.unitId, // Asegura que unit_id esté presente
              keyConcepts: note.key_concepts,
              summary: note.summary
            }));
          }
          return res;
        })
      );
  }

  addNote(note: Note): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_note.php`, this.mapNoteForSave(note));
  }

  updateNote(note: Note): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_note.php`, this.mapNoteForSave(note));
  }

  deleteNote(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/delete_note.php`, { id });
  }
}
export type { Note };

