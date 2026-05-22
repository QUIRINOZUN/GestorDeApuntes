import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../../services/task.service';
import { CourseService, Course } from '../../services/course.service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  courses: Course[] = [];
  newTask: Task = { user_id: 0, curso_id: 0, description: '', due_date: '', status: 'Pendiente', priority: 'media' };
  showNewTaskForm = false;
  userId: number = 0;

  constructor(private taskService: TaskService, private courseService: CourseService) {}

  ngOnInit() {
    this.userId = Number(localStorage.getItem('user_id')) || 0;
    console.log('userId:', this.userId); // Depuración
    if (!this.userId) {
      alert('Debes iniciar sesión para ver tus tareas');
      // Si usas rutas, descomenta la siguiente línea:
      // this.router.navigate(['/login']);
      return;
    }
    this.loadCourses();
    this.loadTasks();
  }

  loadCourses() {
    this.courseService.getCoursesByUser(this.userId).subscribe((courses: any) => {
      if (Array.isArray(courses)) {
        this.courses = courses;
      } else {
        this.courses = [];
        if (courses && courses.error) {
          alert('Error al cargar cursos: ' + courses.error);
        }
      }
    });
  }

  loadTasks() {
    this.taskService.getTasks(this.userId).subscribe(tasks => {
      this.tasks = Array.isArray(tasks) ? tasks : [];
    });
  }

  addTask() {
    this.showNewTaskForm = true;
    this.newTask = { user_id: this.userId, curso_id: 0, description: '', due_date: '', status: 'Pendiente', priority: 'media' };
  }

  saveNewTask() {
    if (this.newTask.description && this.newTask.due_date && this.newTask.curso_id) {
      this.newTask.user_id = this.userId;
      this.taskService.addTask(this.newTask).subscribe(() => {
        this.loadTasks();
        this.showNewTaskForm = false;
      });
    }
  }

  cancelNewTask() {
    this.showNewTaskForm = false;
  }

  editTask(index: number) {
    this.tasks[index].editing = true;
  }

  saveTask(index: number) {
    const task = this.tasks[index];
    task.user_id = this.userId;
    this.taskService.updateTask(task).subscribe(() => {
      this.tasks[index].editing = false;
      this.loadTasks();
    });
  }

  deleteTask(index: number) {
    const id = this.tasks[index].id;
    if (id) {
      this.taskService.deleteTask(id, this.userId).subscribe(() => {
        this.loadTasks();
      });
    }
  }

  getMateriaNombre(curso_id: number): string {
    const curso = this.courses.find(c => c.id === curso_id);
    return curso ? curso.name : 'Otro';
  }
}
