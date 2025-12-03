import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard.page';
import { LoginPageComponent } from './pages/login.page';
import { UsersPageComponent } from './pages/users.page';
import { RolesPageComponent } from './pages/roles.page';
import { PermissionsPageComponent } from './pages/permissions.page';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  { path: '', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: 'users', component: UsersPageComponent, canActivate: [authGuard] },
  { path: 'roles', component: RolesPageComponent, canActivate: [authGuard] },
  { path: 'permissions', component: PermissionsPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
