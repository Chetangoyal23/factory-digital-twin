import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout';
import { DashboardPageComponent } from './pages/dashboard-page';
import { AnalyticsPageComponent } from './pages/analytics-page';
import { MaintenancePageComponent } from './pages/maintenance-page';
import { AlertsPageComponent } from './pages/alerts-page';
import { SettingsPageComponent } from './pages/settings-page';
import { LoginPageComponent } from './pages/login-page';
import { SupportPageComponent } from './pages/support-page';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  // Public Routes
  { path: 'login', component: LoginPageComponent },

  // Protected Routes (Wrapped in Main Layout)
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardPageComponent },
      { path: 'analytics', component: AnalyticsPageComponent },
      { path: 'maintenance', component: MaintenancePageComponent },
      { path: 'alerts', component: AlertsPageComponent },
      { path: 'settings', component: SettingsPageComponent },
      { path: 'support', component: SupportPageComponent }
    ]
  },

  // Fallback
  { path: '**', redirectTo: 'dashboard' }
];

