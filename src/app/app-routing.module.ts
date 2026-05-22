import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { CourseDetailsComponent } from './pages/course-details/course-details.component';
import { HomeComponent } from './pages/home/home.component';
import { TasksComponent } from './pages/tasks/tasks.component';
import { NewNoteComponent } from './pages/new-note/new-note.component';
import { CalendarComponent } from './pages/calendar/calendar.component';
import { StudentInfoComponent } from './pages/student-info/student-info.component';
import { UnitDetailsComponent } from './pages/unit-details/unit-details.component';
import { IntroComponent } from './pages/intro.component';
import { ProfileComponent } from './pages/profile/profile.component';

const routes: Routes = [
  { path: '', component: IntroComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'course-details/:id', component: CourseDetailsComponent },
  { path: 'tasks', component: TasksComponent },
  { path: 'tasks/:id', component: TasksComponent },
  { path: 'notes', component: NewNoteComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'calendar/:id', component: CalendarComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'unit-details/:id', component: UnitDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false })], // standalone false, modo html5
  exports: [RouterModule]
})
export class AppRoutingModule { }