import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false,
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
        console.log(res);
        if (res.acceso === 'permitido') {
          // Guardar usuario en AuthService para notificar a toda la app
          this.authService.setUser(res);
          if (res.user_id) {
            localStorage.setItem('user_id', res.user_id);
          }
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
