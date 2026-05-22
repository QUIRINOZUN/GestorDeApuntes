import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService, Course } from '../../services/course.service';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  standalone: false,
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  courses: Course[] = [];
  showNewCourseForm = false;
  newCourse: { name: string; instructor: string } = { name: '', instructor: '' };
  userId: number = 0;

  constructor(private router: Router, private courseService: CourseService) {}

  ngOnInit() {
    // Obtener el user_id del localStorage/sessionStorage o de un servicio de autenticación
    this.userId = Number(localStorage.getItem('user_id')) || 0;
    this.loadCourses();
  }

  loadCourses() {
    if (!this.userId) return;
    this.courseService.getCoursesByUser(this.userId).subscribe(courses => {
      this.courses = courses;
    });
  }

  goToCourseDetails(index: number) {
    if (this.courses[index] && this.courses[index].id) {
      this.router.navigate(['/course-details', this.courses[index].id]);
    }
  }

  showForm() {
    this.showNewCourseForm = true;
    this.newCourse = { name: '', instructor: '' };
  }

  cancelNewCourse() {
    this.showNewCourseForm = false;
    this.newCourse = { name: '', instructor: '' };
  }

  createCourse() {
    if (this.newCourse.name && this.newCourse.instructor && this.userId) {
      const courseToSend = { ...this.newCourse, user_id: this.userId };
      this.courseService.addCourse(courseToSend).subscribe({
        next: () => {
          this.loadCourses();
          this.cancelNewCourse();
        },
        error: (err) => {
          console.error('Error al crear el curso:', err);
          alert('Error al crear el curso: ' + (err?.error?.error || JSON.stringify(err)));
        }
      });
    } else {
      alert('Faltan datos para crear el curso.');
    }
  }
}
