import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { User } from '../models/user';
import { Role } from '../models/role';
import { Permission } from '../models/permission';

@Injectable({ providedIn: 'root' })
export class RbacService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.base}/users`);
  }

  createUser(payload: { email: string; password: string; fullName: string; roleIds: number[] }): Observable<User> {
    return this.http.post<User>(`${this.base}/users`, payload);
  }

  updateUserRoles(userId: number, roleIds: number[]): Observable<User> {
    return this.http.patch<User>(`${this.base}/users/${userId}/roles`, { roleIds });
  }

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.base}/roles`);
  }

  createRole(payload: { name: string; description?: string; permissionIds: number[] }): Observable<Role> {
    return this.http.post<Role>(`${this.base}/roles`, payload);
  }

  updateRolePermissions(roleId: number, permissionIds: number[]): Observable<Role> {
    return this.http.patch<Role>(`${this.base}/roles/${roleId}/permissions`, { permissionIds });
  }

  deleteRole(roleId: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/roles/${roleId}`);
  }

  getPermissions(): Observable<Permission[]> {
    return this.http.get<Permission[]>(`${this.base}/permissions`);
  }

  createPermission(payload: { name: string; description?: string }): Observable<Permission> {
    return this.http.post<Permission>(`${this.base}/permissions`, payload);
  }

  deletePermission(permissionId: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/permissions/${permissionId}`);
  }
}
