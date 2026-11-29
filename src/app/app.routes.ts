import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register';
import { LoginComponent } from './pages/login';
import { DashboardComponent } from './pages/dashboard';
import { authGuard } from './auth.guard';
import { DetailsComponent } from './pages/details/details.component';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'details/:id', component: DetailsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' },
];