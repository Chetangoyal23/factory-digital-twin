import { Routes } from '@angular/router';
import { DashboardPageComponent } from './pages/dashboard-page';
import { AnalyticsPageComponent } from './pages/analytics-page';
import { MaintenancePageComponent } from './pages/maintenance-page';
import { AlertsPageComponent } from './pages/alerts-page';
import { SettingsPageComponent } from './pages/settings-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'analytics', component: AnalyticsPageComponent },
  { path: 'maintenance', component: MaintenancePageComponent },
  { path: 'alerts', component: AlertsPageComponent },
  { path: 'settings', component: SettingsPageComponent },
  { path: '**', redirectTo: 'dashboard' }
];

