import { Component, Input } from '@angular/core';
import { CommonModule, NgClass, NgSwitch, NgSwitchCase } from '@angular/common';

@Component({
  selector: 'app-metric-card',
  standalone: true,
  imports: [CommonModule, NgClass, NgSwitch, NgSwitchCase],
  template: `
    <div
      class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f1928] to-[#0b1221] border border-dark-600/60 shadow-[0_10px_40px_rgba(0,0,0,0.35)] px-6 py-5 flex items-center gap-5 h-40"
    >
      <div class="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(6,214,214,0.12),transparent_45%)]"></div>
      <div class="relative w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold" [ngClass]="iconClass">
        <ng-container [ngSwitch]="icon">
          <svg *ngSwitchCase="'energy'" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2L5 14h5v8l8-12h-5z" />
          </svg>
          <svg *ngSwitchCase="'water'" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2s6 6.52 6 11.2C18 17.52 15.314 21 12 21s-6-3.48-6-7.8C6 8.52 12 2 12 2z" />
          </svg>
          <svg *ngSwitchCase="'health'" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.1 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.54 0 3.04.99 3.57 2.36h1.87C14.46 4.99 15.96 4 17.5 4 20 4 22 6 22 8.5c0 3.78-3.4 6.86-8.65 11.54l-1.25 1.31z" />
          </svg>
          <svg *ngSwitchCase="'alerts'" class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L1 21h22L12 2zm0 14.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zm-1-7h2v5h-2v-5z" />
          </svg>
          <span *ngSwitchDefault class="text-2xl">{{ icon }}</span>
        </ng-container>
      </div>
      <div class="relative leading-tight">
        <p class="text-base text-gray-300 font-semibold mb-1">{{ label }}</p>
        <p class="text-4xl font-black tracking-tight text-white">{{ value }}</p>
        <p *ngIf="unit" class="text-2xl font-black text-white mt-1">{{ unit }}</p>
      </div>
    </div>
  `,
  styles: []
})
export class MetricCardComponent {
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() unit?: string;
  @Input() icon: string = '';
  @Input() iconClass: string = 'bg-cyan-500/20 text-cyan-300';
}
