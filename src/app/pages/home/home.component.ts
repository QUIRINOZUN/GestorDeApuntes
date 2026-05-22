import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { Subscription } from 'rxjs';
import { NotificationService, Notificacion } from '../../services/notification.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  username: string | null = null;
  private authSub: Subscription | undefined;
  notificaciones: Notificacion[] = [];

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authSub = this.authService.getUser().subscribe(user => {
      this.username = user ? user.username : null;
      // Obtener notificaciones si hay usuario activo
      if (user && (user.id || user.userId || user.user_id)) {
        const userId = user.id || user.userId || user.user_id;
        this.notificationService.getNotifications(userId).subscribe(res => {
          this.notificaciones = res.notificaciones || [];
        });
      }
    });
  }

  ngOnDestroy() {
    if (this.authSub) this.authSub.unsubscribe();
  }

  goToActivity(n: Notificacion, event?: Event) {
    if (event) event.preventDefault();
    if (!n || !n.id || !n.type) return;
    let route = '';
    if (n.type === 'tarea') {
      route = `/tasks/${n.id}`;
    } else if (n.type === 'evento') {
      route = `/calendar/${n.id}`;
    } else {
      // Por si hay otros tipos en el futuro
      route = `/${n.type}/${n.id}`;
    }
    this.router.navigate([route]);
  }
}
