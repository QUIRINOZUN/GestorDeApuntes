import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'QuiriNotes';
  showHeader = true;

  constructor(private authService: AuthService, private router: Router) {
    this.router.events.subscribe(() => {
      const currentUrl = this.router.url;
      this.showHeader = !(currentUrl === '/login' || currentUrl === '/register');
    });
  }

  ngOnInit() {
    this.authService.clearUser();
    const currentUrl = this.router.url;
    this.showHeader = !(currentUrl === '/login' || currentUrl === '/register');
  }
}