import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  navActive = false;
  isAuthenticated = false;
  username: string | null = null;
  private authSub: Subscription | undefined;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit() {
    this.authSub = this.authService.getUser().subscribe(user => {
      this.isAuthenticated = !!user;
      this.username = user ? user.username : null;
    });
  }

  ngOnDestroy() {
    if (this.authSub) this.authSub.unsubscribe();
  }

  toggleMenu() {
    this.navActive = !this.navActive;
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
