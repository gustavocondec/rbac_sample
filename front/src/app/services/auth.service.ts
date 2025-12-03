import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthResponse } from '../models/auth';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'rbac_auth';
  private currentUser$ = new BehaviorSubject<AuthResponse | null>(this.loadFromStorage());

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${environment.apiBaseUrl}/auth/login`, { email, password })
      .pipe(tap(res => {
        this.currentUser$.next(res);
        localStorage.setItem(this.storageKey, JSON.stringify(res));
      }));
  }

  logout() {
    localStorage.removeItem(this.storageKey);
    this.currentUser$.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.currentUser$.value?.token;
  }

  get token(): string | null {
    return this.currentUser$.value?.token ?? null;
  }

  get currentUser(): AuthResponse | null {
    return this.currentUser$.value;
  }

  private loadFromStorage(): AuthResponse | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) { return null; }
    try {
      return JSON.parse(raw) as AuthResponse;
    } catch {
      return null;
    }
  }
}
