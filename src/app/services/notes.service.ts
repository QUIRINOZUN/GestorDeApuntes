import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private apiUrl = 'http://localhost/quirinotesphp'; // Asegúrate de poner tu ruta real

  constructor(private http: HttpClient) {}

  getNotesByUnit(unitId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/get_notes_by_unit.php?unit_id=${unitId}`);
  }
  agregarNota(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/agregar_nota.php`, data);
  }

  deleteNote(noteId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete_note.php?note_id=${noteId}`);
  }
}
