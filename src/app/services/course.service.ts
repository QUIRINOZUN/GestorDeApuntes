import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Course, Unit } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.apiUrl}/get_courses.php`);
  }

  getCoursesByUser(userId: number): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.apiUrl}/get_courses.php?user_id=${userId}`);
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/get_course.php?id=${id}`);
  }

  addCourse(course: { name: string; instructor: string; user_id: number; description?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_course.php`, course);
  }

  updateCourse(course: Course): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_course.php`, course);
  }

  deleteCourse(id: number, user_id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/delete_course.php`, { id, user_id });
  }

  // Unidades
  getUnits(courseId: number): Observable<Unit[]> {
    return this.http.get<Unit[]>(`${this.apiUrl}/get_units.php?courseId=${courseId}`);
  }

  addUnit(unit: Unit): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_unit.php`, unit);
  }

  updateUnit(unit: Unit): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_unit.php`, unit);
  }

  deleteUnit(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/delete_unit.php`, { id });
  }
}
export type { Course };

