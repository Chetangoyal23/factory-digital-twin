import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: '**', redirectTo: 'dashboard' }
];
