import { Component } from '@angular/core';

@Component({
  selector: 'app-motor-load-chart',
  standalone: true,
  template: `
    <div class="flex flex-col h-full">
      <h3 class="text-base font-semibold text-[#e7f2ff] mb-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">Motor Load (C-13)</h3>
      <div class="rounded-xl bg-gradient-to-b from-[#0f2f52] via-[#0c2744] to-[#0b1f37] border border-[#1f3657] shadow-[0_10px_26px_rgba(0,0,0,0.32)] p-3.5">
        <svg viewBox="0 0 340 170" class="w-full h-[160px]" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="motorFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style="stop-color:#1fb8ff;stop-opacity:0.38" />
              <stop offset="100%" style="stop-color:#1fb8ff;stop-opacity:0" />
            </linearGradient>
          </defs>

          <g stroke="#1f3657" stroke-width="1">
            <line x1="50" y1="40" x2="50" y2="150" />
            <line x1="50" y1="150" x2="310" y2="150" />
            <line x1="50" y1="100" x2="310" y2="100" stroke="#1c3a5a" stroke-dasharray="2 4" />
            <line x1="50" y1="70" x2="310" y2="70" stroke="#1c3a5a" stroke-dasharray="2 4" />
            <line x1="110" y1="40" x2="110" y2="150" stroke="#1c3a5a" stroke-dasharray="2 4" />
            <line x1="170" y1="40" x2="170" y2="150" stroke="#1c3a5a" stroke-dasharray="2 4" />
            <line x1="230" y1="40" x2="230" y2="150" stroke="#1c3a5a" stroke-dasharray="2 4" />
            <line x1="290" y1="40" x2="290" y2="150" stroke="#1c3a5a" stroke-dasharray="2 4" />
          </g>

          <polygon
            points="55,120 95,95 125,75 155,105 185,85 215,95 245,70 275,90 305,75 310,150 55,150"
            fill="url(#motorFill)"
          />
          <polyline
            points="55,120 95,95 125,75 155,105 185,85 215,95 245,70 275,90 305,75"
            fill="none"
            stroke="#1fb8ff"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <text x="24" y="73" font-size="10" fill="#8fb1d2" font-weight="600">80</text>
          <text x="24" y="103" font-size="10" fill="#8fb1d2" font-weight="600">70</text>
          <text x="24" y="133" font-size="10" fill="#8fb1d2" font-weight="600">60</text>
        </svg>
      </div>
    </div>
  `
})
export class MotorLoadChartComponent {}
