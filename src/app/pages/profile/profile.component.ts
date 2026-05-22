import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService, UserProfile } from '../../services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  username: string = '';
  email: string = '';
  userId: number = 0;
  showChangePassword = false;
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  passwordMessage = '';

  // Estados de edición individuales
  editingUsername = false;
  editingEmail = false;
  tempUsername = '';
  tempEmail = '';

  constructor(private router: Router, private profileService: ProfileService) {}

  ngOnInit() {
    // Obtener userId del usuario activo desde localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.userId = user.id || user.userId || user.user_id;
    }
    this.loadProfile();
  }

  loadProfile() {
    this.profileService.getProfile(this.userId).subscribe((profile: UserProfile) => {
      this.username = profile.username;
      this.email = profile.email;
    });
  }

  // Edición de usuario
  editUsername() {
    this.editingUsername = true;
    this.tempUsername = this.username;
  }
  saveUsername() {
    this.profileService.updateProfile({ id: this.userId, username: this.tempUsername, email: this.email }).subscribe((res: any) => {
      if (res.success) {
        this.username = this.tempUsername;
        this.editingUsername = false;
      }
    });
  }
  cancelUsername() {
    this.editingUsername = false;
    this.tempUsername = this.username;
  }

  // Edición de correo
  editEmail() {
    this.editingEmail = true;
    this.tempEmail = this.email;
  }
  saveEmail() {
    this.profileService.updateProfile({ id: this.userId, username: this.username, email: this.tempEmail }).subscribe((res: any) => {
      if (res.success) {
        this.email = this.tempEmail;
        this.editingEmail = false;
      }
    });
  }
  cancelEmail() {
    this.editingEmail = false;
    this.tempEmail = this.email;
  }

  openChangePassword() {
    this.showChangePassword = true;
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.passwordMessage = '';
  }

  closeChangePassword() {
    this.showChangePassword = false;
    this.passwordMessage = '';
  }

  changePassword() {
    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.passwordMessage = 'Todos los campos son obligatorios.';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.passwordMessage = 'Las contraseñas no coinciden.';
      return;
    }
    this.profileService.changePassword(this.userId, this.currentPassword, this.newPassword).subscribe((res: any) => {
      if (res.success) {
        this.passwordMessage = 'Contraseña cambiada exitosamente.';
        setTimeout(() => this.closeChangePassword(), 1500);
      } else {
        this.passwordMessage = res.message || 'Error al cambiar la contraseña.';
      }
    });
  }

  logout() {
    this.router.navigate(['/login']);
  }
}
