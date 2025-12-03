import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard-page',
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>Bienvenido</h2>
      <p *ngIf="auth.currentUser as user">
        Sesión iniciada como <strong>{{ user.fullName }}</strong> ({{ user.email }}).
      </p>
      <p>Roles: <span *ngIf="auth.currentUser">{{ auth.currentUser.roles.join(', ') }}</span></p>
      <p>Permisos: <span *ngIf="auth.currentUser">{{ auth.currentUser.permissions.join(', ') }}</span></p>
    </div>
    <div class="card">
      <h3>¿Qué puedes hacer?</h3>
      <ul>
        <li>Gestionar usuarios: crear y asignar roles.</li>
        <li>Gestionar roles: definir y asignar permisos.</li>
        <li>Gestionar permisos: crear nuevos permisos atómicos.</li>
      </ul>
    </div>
  `
})
export class DashboardPageComponent {
  auth = inject(AuthService);
}
