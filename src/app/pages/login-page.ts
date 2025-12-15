import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-login-page',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="min-h-screen flex items-center justify-center bg-[#050c18] relative overflow-hidden">
      <!-- Background Effects -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,214,214,0.08),transparent_45%)]"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_45%)]"></div>

      <div class="w-full max-w-md p-8 rounded-2xl bg-[#0b1424] border border-[#1f2f4b] shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative z-10">
        <div class="flex flex-col items-center mb-8">
          <div class="w-12 h-12 bg-cyan-400 rounded-xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(6,214,214,0.4)]">
            <span class="text-dark-900 font-bold text-xl">A</span>
          </div>
          <h2 class="text-3xl font-bold text-white tracking-tight">Welcome Back</h2>
          <p class="text-gray-400 mt-2">Sign in to access Factory Digital Twin</p>
        </div>

        <form (submit)="onSubmit($event)" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-2">Username</label>
            <input
              type="text"
              [(ngModel)]="username"
              name="username"
              class="w-full px-4 py-3 rounded-lg bg-[#050c18] border border-[#1f2f4b] text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-gray-600"
              placeholder="Enter your username"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input
              type="password"
              [(ngModel)]="password"
              name="password"
              class="w-full px-4 py-3 rounded-lg bg-[#050c18] border border-[#1f2f4b] text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder-gray-600"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            class="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-lg shadow-[0_0_20px_rgba(6,214,214,0.25)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <p class="mt-8 text-center text-sm text-gray-500">
          Restricted Access system. Authorized personnel only.
        </p>
      </div>
    </div>
  `
})
export class LoginPageComponent {
    username = 'Eva Rostova';
    password = '';

    constructor(private auth: AuthService) { }

    onSubmit(e: Event) {
        e.preventDefault();
        // Allow any login for demo purposes
        this.auth.login(this.username);
    }
}
