import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgIf],
  template: `
    <header style="background:#111827; color:white; padding: 12px 0; margin-bottom: 16px;">
      <div class="container" style="display:flex; align-items:center; justify-content:space-between;">
        <div style="font-weight:700;">RBAC Demo</div>
        <nav *ngIf="auth.isLoggedIn()">
          <a routerLink="/" style="margin-right:12px;">Dashboard</a>
          <a routerLink="/users" style="margin-right:12px;">Usuarios</a>
          <a routerLink="/roles" style="margin-right:12px;">Roles</a>
          <a routerLink="/permissions" style="margin-right:12px;">Permisos</a>
          <a href="#" (click)="logout()">Salir</a>
        </nav>
      </div>
    </header>
    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  auth = inject(AuthService);

  logout() {
    this.auth.logout();
  }
}
