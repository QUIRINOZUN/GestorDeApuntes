import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost/quirinotesphp/';
  private authState = new BehaviorSubject<any>(this.getUserFromStorage());

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}login.php`, { username, password });
  }

  register(username: string, email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}register.php`, {
      username,
      email,
      password
    });
  }

  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    this.authState.next(user);
  }

  clearUser() {
    localStorage.removeItem('user');
    this.authState.next(null);
  }

  getUser(): Observable<any> {
    return this.authState.asObservable();
  }

  getUserFromStorage() {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }
}
