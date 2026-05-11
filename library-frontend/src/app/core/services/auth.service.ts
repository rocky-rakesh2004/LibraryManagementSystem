import { Injectable } from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment }
from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl =
    environment.apiUrl;

  constructor(
    private http: HttpClient,
  ) {}

  register(data: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/auth/register`,
      data,
    );
  }

  login(data: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/auth/login`,
      data,
    );
  }

  saveToken(token: string) {

    localStorage.setItem(
      'token',
      token,
    );
  }

  getToken() {

    return localStorage.getItem(
      'token',
    );
  }

  logout() {

    localStorage.removeItem(
      'token',
    );
  }

  isLoggedIn(): boolean {

    return !!this.getToken();
  }

  getUserRole(): string | null {

    const token =
      this.getToken();

    if (!token) {
      return null;
    }

    const payload =
      JSON.parse(
        atob(token.split('.')[1]),
      );

    return payload.role;
  }

  isAdmin(): boolean {

    return this.getUserRole()
      === 'admin';
  }
}