import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 bg-dark-900 border-r border-dark-700 flex flex-col fixed h-screen top-0 left-0 z-50">
      <!-- Logo Section -->
      <div class="p-6 border-b border-dark-700">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
            <span class="text-dark-900 font-bold text-sm">A</span>
          </div>
          <span class="text-cyan-400 font-bold text-lg">AETHER</span>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <a
          routerLink="/dashboard"
          routerLinkActive="bg-dark-700 border-l-2 border-cyan-400"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 transition-all duration-200 group"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
          <span class="text-sm">Dashboard</span>
        </a>

        <a
          routerLink="/analytics"
          routerLinkActive="bg-dark-700 border-l-2 border-cyan-400"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 transition-all duration-200 group"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
          <span class="text-sm">Analytics</span>
        </a>

        <a
          routerLink="/maintenance"
          routerLinkActive="bg-dark-700 border-l-2 border-cyan-400"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 transition-all duration-200 group"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 17v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clip-rule="evenodd" />
          </svg>
          <span class="text-sm">Maintenance</span>
        </a>

        <a
          routerLink="/alerts"
          routerLinkActive="bg-dark-700 border-l-2 border-cyan-400"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 transition-all duration-200 group"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" />
          </svg>
          <span class="text-sm">Alerts</span>
        </a>

        <a
          routerLink="/settings"
          routerLinkActive="bg-dark-700 border-l-2 border-cyan-400"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-cyan-400 transition-all duration-200 group"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
          </svg>
          <span class="text-sm">Settings</span>
        </a>
      </nav>

      <!-- Bottom Navigation -->
      <div class="px-4 py-4 border-t border-dark-700 space-y-2">
        <a
          routerLink="/support"
          class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-cyan-400 transition-all duration-200"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18.243 11.457a1 1 0 100-2 1 1 0 000 2zm2 0a3 3 0 11-6 0 3 3 0 016 0zm0-4a3 3 0 11-6 0 3 3 0 016 0zm-15 8a3 3 0 11-6 0 3 3 0 016 0zM3 11a1 1 0 100-2 1 1 0 000 2zm0 4a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
          </svg>
          <span class="text-sm">Support</span>
        </a>

        <button
          (click)="logout()"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-red-400 transition-all duration-200 text-left"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
          </svg>
          <span class="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  `,
  styles: []
})
export class SidebarComponent {
  constructor(private auth: AuthService) { }

  logout() {
    this.auth.logout();
  }
}
