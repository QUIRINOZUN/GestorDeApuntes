import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private getUrl = 'http://localhost/quirinotesphp';
  private updateUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getStudentById(id: string): Observable<any> {
    return this.http.post(this.getUrl, { id });
  }

  updateStudent(student: any): Observable<any> {
    return this.http.post(this.updateUrl, student);
  }
}
