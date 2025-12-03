import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RbacService } from '../services/rbac.service';
import { Role } from '../models/role';
import { Permission } from '../models/permission';

@Component({
  standalone: true,
  selector: 'app-roles-page',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Roles</h2>
      <form #roleForm="ngForm" (ngSubmit)="createRole(roleForm)">
        <div style="display:grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap:12px;">
          <div>
            <label>Nombre</label>
            <input name="name" [(ngModel)]="newRole.name" required />
          </div>
          <div>
            <label>Descripción</label>
            <input name="description" [(ngModel)]="newRole.description" />
          </div>
          <div>
            <label>Permisos</label>
            <select name="permissionIds" [(ngModel)]="newRole.permissionIds" multiple size="5">
              <option *ngFor="let p of permissions" [ngValue]="p.id">{{ p.name }}</option>
            </select>
          </div>
        </div>
        <button type="submit" style="margin-top:12px;" [disabled]="roleForm.invalid">Crear rol</button>
      </form>
      <p *ngIf="message" style="margin-top:8px; color:#059669;">{{ message }}</p>
    </div>

    <div class="card">
      <h3>Listado</h3>
      <table>
        <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Permisos</th>
          <th>Editar</th>
          <th></th>
        </tr>
        </thead>
        <tbody>
        <tr *ngFor="let r of roles">
          <td>{{ r.name }}</td>
          <td>{{ r.description }}</td>
          <td>{{ r.permissions.join(', ') }}</td>
          <td>
            <select [(ngModel)]="rolePermissionsSelection[r.id]" name="perm-{{r.id}}" multiple size="4">
              <option *ngFor="let p of permissions" [ngValue]="p.id">{{ p.name }}</option>
            </select>
            <div style="margin-top:6px;">
              <button (click)="savePermissions(r)">Guardar</button>
            </div>
          </td>
          <td><button class="secondary" (click)="deleteRole(r)">Eliminar</button></td>
        </tr>
        </tbody>
      </table>
    </div>
  `
})
export class RolesPageComponent implements OnInit {
  roles: Role[] = [];
  permissions: Permission[] = [];
  rolePermissionsSelection: Record<number, number[]> = {};
  newRole = { name: '', description: '', permissionIds: [] as number[] };
  message = '';

  constructor(private rbac: RbacService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.rbac.getPermissions().subscribe(perms => {
      this.permissions = perms;
      this.rbac.getRoles().subscribe(roles => {
        this.roles = roles;
        this.syncSelections();
      });
    });
  }

  syncSelections() {
    this.roles.forEach(r => {
      this.rolePermissionsSelection[r.id] = this.permissions
        .filter(p => r.permissions.includes(p.name))
        .map(p => p.id);
    });
  }

  createRole(form: NgForm) {
    if (form.invalid) return;
    this.rbac.createRole(this.newRole).subscribe({
      next: role => {
        this.roles.push(role);
        this.syncSelections();
        form.resetForm({ permissionIds: [] });
        this.message = 'Rol creado';
      },
      error: err => this.message = err?.error?.error || 'No se pudo crear'
    });
  }

  savePermissions(role: Role) {
    const permissionIds = this.rolePermissionsSelection[role.id] || [];
    this.rbac.updateRolePermissions(role.id, permissionIds).subscribe({
      next: updated => {
        const idx = this.roles.findIndex(r => r.id === updated.id);
        if (idx >= 0) this.roles[idx] = updated;
        this.message = 'Permisos actualizados';
      },
      error: err => this.message = err?.error?.error || 'No se pudo actualizar'
    });
  }

  deleteRole(role: Role) {
    if (!confirm(`Eliminar rol ${role.name}?`)) return;
    this.rbac.deleteRole(role.id).subscribe({
      next: () => {
        this.roles = this.roles.filter(r => r.id !== role.id);
        delete this.rolePermissionsSelection[role.id];
      },
      error: () => this.message = 'No se pudo eliminar'
    });
  }
}
