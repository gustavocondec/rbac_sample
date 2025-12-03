import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RbacService } from '../services/rbac.service';
import { User } from '../models/user';
import { Role } from '../models/role';

@Component({
  standalone: true,
  selector: 'app-users-page',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Usuarios</h2>
      <form #userForm="ngForm" (ngSubmit)="createUser(userForm)">
        <div style="display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap:12px;">
          <div>
            <label>Email</label>
            <input name="email" type="email" [(ngModel)]="newUser.email" required />
          </div>
          <div>
            <label>Nombre</label>
            <input name="fullName" type="text" [(ngModel)]="newUser.fullName" required />
          </div>
          <div>
            <label>Contraseña</label>
            <input name="password" type="password" [(ngModel)]="newUser.password" required />
          </div>
          <div>
            <label>Roles</label>
            <select name="roleIds" [(ngModel)]="newUser.roleIds" multiple size="3">
              <option *ngFor="let r of roles" [ngValue]="r.id">{{ r.name }}</option>
            </select>
          </div>
        </div>
        <button type="submit" style="margin-top:12px;" [disabled]="userForm.invalid">Crear usuario</button>
      </form>
      <p *ngIf="message" style="margin-top:8px; color:#059669;">{{ message }}</p>
    </div>

    <div class="card">
      <h3>Listado</h3>
      <table>
        <thead>
          <tr>
            <th>Email</th>
            <th>Nombre</th>
            <th>Roles</th>
            <th>Permisos</th>
            <th>Editar roles</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let u of users">
            <td>{{ u.email }}</td>
            <td>{{ u.fullName }}</td>
            <td>{{ u.roles.join(', ') }}</td>
            <td>{{ u.permissions.join(', ') }}</td>
            <td>
              <select [(ngModel)]="userRolesSelection[u.id]" name="roles-{{u.id}}" multiple size="3">
                <option *ngFor="let r of roles" [ngValue]="r.id">{{ r.name }}</option>
              </select>
              <div style="margin-top:6px;">
                <button (click)="saveRoles(u)">Guardar</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class UsersPageComponent implements OnInit {
  users: User[] = [];
  roles: Role[] = [];
  newUser = { email: '', fullName: '', password: '', roleIds: [] as number[] };
  userRolesSelection: Record<number, number[]> = {};
  message = '';

  constructor(private rbac: RbacService) {}

  ngOnInit() {
    this.loadRolesAndUsers();
  }

  loadRolesAndUsers() {
    this.rbac.getRoles().subscribe(roles => {
      this.roles = roles;
      this.rbac.getUsers().subscribe(users => {
        this.users = users;
        this.syncSelections();
      });
    });
  }

  syncSelections() {
    this.users.forEach(u => {
      this.userRolesSelection[u.id] = this.roles
        .filter(r => u.roles.includes(r.name))
        .map(r => r.id);
    });
  }

  createUser(form: NgForm) {
    if (form.invalid) { return; }
    this.rbac.createUser(this.newUser).subscribe({
      next: user => {
        this.message = 'Usuario creado';
        this.users.push(user);
        this.syncSelections();
        form.resetForm({ roleIds: [] });
      },
      error: err => this.message = err?.error?.error || 'No se pudo crear el usuario'
    });
  }

  saveRoles(user: User) {
    const roleIds = this.userRolesSelection[user.id] || [];
    this.rbac.updateUserRoles(user.id, roleIds).subscribe({
      next: updated => {
        const idx = this.users.findIndex(u => u.id === updated.id);
        if (idx >= 0) this.users[idx] = updated;
        this.message = 'Roles actualizados';
      },
      error: err => this.message = err?.error?.error || 'No se pudo actualizar'
    });
  }
}
