import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-temperature-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card-dark h-full flex flex-col rounded-2xl overflow-hidden border border-dark-600/70 bg-gradient-to-br from-[#0f172a] to-[#0b1221] shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
      <div class="px-5 pt-4 pb-3 flex items-center justify-between">
        <h3 class="text-xl font-semibold text-white tracking-tight">Temperature & Vibration</h3>
        <span class="text-xs text-gray-400">Live</span>
      </div>
      <div class="flex-1 px-5 pb-5">
        <svg viewBox="0 0 320 220" class="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <rect x="40" y="20" width="250" height="160" fill="rgba(255,255,255,0.01)" stroke="#1f2a3d" />
          <g stroke="#2f3c52" stroke-width="1">
            <line *ngFor="let x of [40,90,140,190,240,290]" [attr.x1]="x" y1="20" [attr.x2]="x" y2="180" />
            <line *ngFor="let y of [60,100,140,180]" x1="40" [attr.y1]="y" x2="290" [attr.y2]="y" />
          </g>
          <text x="20" y="40" font-size="10" fill="#9ca3af" text-anchor="end">75</text>
          <text x="20" y="100" font-size="10" fill="#9ca3af" text-anchor="end">73</text>
          <text x="20" y="160" font-size="10" fill="#9ca3af" text-anchor="end">71</text>
          <text x="40" y="195" font-size="10" fill="#9ca3af">0</text>
          <text x="170" y="195" font-size="10" fill="#9ca3af">10</text>
          <text x="290" y="195" font-size="10" fill="#9ca3af">15</text>
          <polyline points="40,120 70,110 100,125 130,105 160,100 190,115 220,108 250,130 280,118" fill="none" stroke="#a855f7" stroke-width="2" stroke-linejoin="round" />
          <polyline points="40,90 70,82 100,95 130,78 160,72 190,88 220,80 250,100 280,94" fill="none" stroke="#06d6d6" stroke-width="2.2" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
  `,
  styles: []
})
export class TemperatureChartComponent {}
