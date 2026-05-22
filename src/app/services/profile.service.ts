import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserProfile {
  id?: number;
  username: string;
  email: string;
  properties?: { name: string; value: string }[];
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private apiUrl = 'http://localhost/quirinotesphp';

  constructor(private http: HttpClient) {}

  getProfile(userId: number): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/get_profile.php?userId=${userId}`);
  }

  updateProfile(profile: UserProfile): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_profile.php`, profile);
  }

  changePassword(userId: number, currentPassword: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/change_password.php`, { userId, currentPassword, newPassword });
  }
}
