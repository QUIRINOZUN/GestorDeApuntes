import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Servicios

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { HomeComponent } from './pages/home/home.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { CourseDetailsComponent } from './pages/course-details/course-details.component';
import { UnitDetailsComponent } from './pages/unit-details/unit-details.component';
import { NewNoteComponent } from './pages/new-note/new-note.component';
import { TasksComponent } from './pages/tasks/tasks.component';
import { CalendarComponent } from './pages/calendar/calendar.component';
import { StudentInfoComponent } from './pages/student-info/student-info.component';
import { HeaderComponent } from './shared/header/header.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { IntroComponent } from './pages/intro.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    CoursesComponent,
    CourseDetailsComponent,
    UnitDetailsComponent,
    NewNoteComponent,
    TasksComponent,
    CalendarComponent,
    StudentInfoComponent,
    HeaderComponent,
    ProfileComponent,
    // Introductory landing page
    IntroComponent
  ],
  imports: [BrowserModule, FormsModule, HttpClientModule, CommonModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
  
})
export class AppModule {}
