import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="card" style="max-width:420px; margin:40px auto;">
      <h2>Ingresar</h2>
      <form (ngSubmit)="onSubmit()" #form="ngForm">
        <label>Email</label>
        <input name="email" type="email" [(ngModel)]="email" required />
        <label>Contraseña</label>
        <input name="password" type="password" [(ngModel)]="password" required />
        <button type="submit" [disabled]="form.invalid">Entrar</button>
      </form>
      <p *ngIf="error" style="color:#b91c1c; margin-top:12px;">{{ error }}</p>
    </div>
  `
})
export class LoginPageComponent {
  email = 'admin@example.com';
  password = 'admin123';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => this.error = err?.error?.error || 'Credenciales inválidas'
    });
  }
}
