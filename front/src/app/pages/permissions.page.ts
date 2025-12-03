import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RbacService } from '../services/rbac.service';
import { Permission } from '../models/permission';

@Component({
  standalone: true,
  selector: 'app-permissions-page',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h2>Permisos</h2>
      <form #permForm="ngForm" (ngSubmit)="createPermission(permForm)">
        <div style="display:grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap:12px;">
          <div>
            <label>Nombre</label>
            <input name="name" [(ngModel)]="newPermission.name" required />
          </div>
          <div>
            <label>Descripción</label>
            <input name="description" [(ngModel)]="newPermission.description" />
          </div>
        </div>
        <button type="submit" style="margin-top:12px;" [disabled]="permForm.invalid">Crear permiso</button>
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
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of permissions">
            <td>{{ p.name }}</td>
            <td>{{ p.description }}</td>
            <td><button class="secondary" (click)="deletePermission(p)">Eliminar</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class PermissionsPageComponent implements OnInit {
  permissions: Permission[] = [];
  newPermission = { name: '', description: '' };
  message = '';

  constructor(private rbac: RbacService) {}

  ngOnInit() {
    this.loadPermissions();
  }

  loadPermissions() {
    this.rbac.getPermissions().subscribe(perms => this.permissions = perms);
  }

  createPermission(form: NgForm) {
    if (form.invalid) return;
    this.rbac.createPermission(this.newPermission).subscribe({
      next: perm => {
        this.permissions.push(perm);
        form.resetForm();
        this.message = 'Permiso creado';
      },
      error: err => this.message = err?.error?.error || 'No se pudo crear'
    });
  }

  deletePermission(perm: Permission) {
    if (!confirm(`Eliminar permiso ${perm.name}?`)) return;
    this.rbac.deletePermission(perm.id).subscribe({
      next: () => this.permissions = this.permissions.filter(p => p.id !== perm.id),
      error: () => this.message = 'No se pudo eliminar'
    });
  }
}
