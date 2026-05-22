import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule, CommonModule]
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.errorMessage = '';
    if (!this.username || !this.password) {
      this.errorMessage = 'Usuario y contraseña son requeridos.';
      return;
    }
    this.loading = true;
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.acceso === 'autorizado') {
          // Guardar token o info si aplica
          this.router.navigate(['/home']);
        } else if (res.acceso === 'en_espera') {
          this.errorMessage = 'Tu cuenta está en espera de autorización.';
        } else if (res.acceso === 'denegado') {
          this.errorMessage = 'Acceso denegado. Contacta al administrador.';
        } else {
          this.errorMessage = 'Credenciales incorrectas.';
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = 'Error de conexión o credenciales incorrectas.';
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
