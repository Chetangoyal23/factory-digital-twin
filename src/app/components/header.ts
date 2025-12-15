import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="bg-[#0a1222] border-b border-dark-700/60 sticky top-0 z-40 shadow-[0_6px_24px_rgba(0,0,0,0.35)]">
      <div class="ml-64 px-8 py-5 flex flex-wrap items-center justify-between gap-6">
        <div class="flex flex-col gap-1">
          <h1 class="text-[42px] md:text-5xl font-black text-white tracking-tight drop-shadow-[0_0_18px_rgba(6,214,214,0.25)] font-display">
            Factory Digital Twin
          </h1>
          <p class="text-base text-gray-400">Real-time operational overview of Plant A-1</p>
        </div>
        <div class="flex items-center gap-4">
          <button
            routerLink="/dashboard"
            class="flex items-center gap-2 px-4 py-2 rounded-2xl border border-cyan-500/40 bg-[#0d1a2f] text-gray-100 hover:text-cyan-300 hover:border-cyan-400 transition-colors shadow-[0_0_14px_rgba(6,214,214,0.18)]"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M12 6v6l3.5 2" />
              <circle cx="12" cy="12" r="9" stroke-width="1.6" />
            </svg>
            <span class="text-sm font-semibold">All Plants</span>
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
          <div class="flex items-center gap-3 pl-5 border-l border-dark-700/60 cursor-pointer hover:opacity-80 transition-opacity" routerLink="/settings">
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-dark-900 font-extrabold shadow-[0_0_16px_rgba(6,214,214,0.35)]">
              ER
            </div>
            <div class="flex flex-col leading-tight">
              <span class="text-sm font-semibold text-white">Eva Rostova</span>
              <span class="text-xs text-cyan-300">Admin</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class HeaderComponent { }
