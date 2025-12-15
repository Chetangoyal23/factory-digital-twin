import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { combineLatest, interval, map, scan, startWith } from "rxjs";
import { LiveDataService } from "../services/live-data.service";



@Component({
  selector: "app-analytics-page",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="card-dark rounded-2xl border border-[#12304a] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <p class="text-xs text-gray-400">Production Rate</p>
          <div class="flex items-end justify-between mt-2">
            <p class="text-3xl font-bold text-white">{{ productionRate$ | async }} u/hr</p>
            <span class="px-2 py-1 text-[11px] rounded-full bg-cyan-500/15 text-cyan-300">Live</span>
          </div>
        </div>
        <div class="card-dark rounded-2xl border border-[#2a1a10] bg-gradient-to-br from-[#2f210d] to-[#1a0f07] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <p class="text-xs text-gray-400">OEE</p>
          <div class="flex items-end justify-between mt-2">
            <p class="text-3xl font-bold text-white">{{ oee$ | async }}%</p>
            <span class="px-2 py-1 text-[11px] rounded-full bg-amber-500/15 text-amber-200">Target 90%</span>
          </div>
        </div>
        <div class="card-dark rounded-2xl border border-[#12304a] bg-gradient-to-br from-[#0f293f] to-[#0b192d] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <p class="text-xs text-gray-400">Downtime (live)</p>
          <div class="flex items-end justify-between mt-2">
            <p class="text-3xl font-bold text-white">{{ downtime$ | async }} min</p>
            <span class="px-2 py-1 text-[11px] rounded-full bg-cyan-500/15 text-cyan-300">24h</span>
          </div>
        </div>
        <div class="card-dark rounded-2xl border border-[#10301f] bg-gradient-to-br from-[#0f2f24] to-[#0a1f17] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          <p class="text-xs text-gray-400">Energy</p>
          <div class="flex items-end justify-between mt-2">
            <p class="text-3xl font-bold text-white">{{ energy$ | async }} kWh</p>
            <span class="px-2 py-1 text-[11px] rounded-full bg-emerald-500/15 text-emerald-300">Optimized</span>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-3 text-xs text-gray-300">
        <span class="text-white font-semibold">Filter:</span>
        <button *ngFor="let f of filters" (click)="setFilter(f)" class="px-3 py-1 rounded-full border"
          [ngClass]="filter === f ? 'border-cyan-400 text-cyan-200 bg-white/5' : 'border-[#1f2f4b] text-gray-400'">{{ f }}</button>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 card-dark rounded-2xl border border-[#12304a] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-lg font-semibold text-white">Temperature & Vibration</h3>
              <p class="text-xs text-gray-500">Live points via WebSocket</p>
            </div>
            <span class="text-[11px] text-cyan-300 uppercase">Live</span>
          </div>
          <div class="rounded-xl border border-[#1f2f4b] bg-[#0b1527] p-4">
            <svg viewBox="0 0 420 220" class="w-full h-64 md:h-56">
              <defs>
                <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#a77bff" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#a77bff" stop-opacity="0" />
                </linearGradient>
                <linearGradient id="gradVibe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#1bd2e8" stop-opacity="0.3" />
                  <stop offset="100%" stop-color="#1bd2e8" stop-opacity="0" />
                </linearGradient>
              </defs>

              <g stroke="#1f304a" stroke-width="1">
                <line *ngFor="let x of gridX" [attr.x1]="x" y1="30" [attr.x2]="x" y2="190" />
                <line *ngFor="let y of gridY" x1="40" [attr.y1]="y" x2="400" [attr.y2]="y" />
              </g>

              <!-- Vibration Graph -->
              <ng-container *ngIf="vibePoints$ | async as vibe">
                <path [attr.d]="vibe.fill" fill="url(#gradVibe)" stroke="none" />
                <path [attr.d]="vibe.stroke" fill="none" stroke="#1bd2e8" stroke-width="2" stroke-linejoin="round" />
              </ng-container>

              <!-- Temperature Graph -->
              <ng-container *ngIf="tempPoints$ | async as temp">
                <path [attr.d]="temp.fill" fill="url(#gradTemp)" stroke="none" />
                <path [attr.d]="temp.stroke" fill="none" stroke="#a77bff" stroke-width="2" stroke-linejoin="round" />
              </ng-container>
            </svg>
            <div class="grid grid-cols-2 gap-3 mt-3 text-xs text-gray-300">
              <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-[#a77bff]"></span>Temperature</div>
              <div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-[#1bd2e8]"></span>Vibration</div>
            </div>
          </div>
        </div>

        <div class="card-dark rounded-2xl border border-[#10301f] bg-gradient-to-br from-[#0f2f24] to-[#0a1f17] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
          <h3 class="text-lg font-semibold text-white mb-4">Energy Trends</h3>
          <div class="space-y-3 text-sm text-gray-200">
            <div class="flex justify-between"><span>Avg load</span><span class="text-cyan-300">{{ avgLoad$ | async }}%</span></div>
            <div class="flex justify-between"><span>Peak kWh</span><span class="text-emerald-300">{{ peakEnergy$ | async }} kWh</span></div>
            <div class="flex justify-between"><span>Humidity</span><span class="text-amber-300">{{ humidity$ | async }}%</span></div>
            <p class="text-xs text-gray-500 mt-1">Data: MQTT topics via WebSocket bridge.</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AnalyticsPageComponent {
  filters: Array<"Day" | "Week" | "Month"> = ["Day", "Week", "Month"];
  filter: "Day" | "Week" | "Month" = "Day";

  gridX = [40, 100, 160, 220, 280, 340, 400];
  gridY = [50, 90, 130, 170];

  productionRate$;
  oee$;
  downtime$;
  energy$;

  tempPoints$;
  vibePoints$;

  avgLoad$;
  peakEnergy$;
  humidity$;

  constructor(private live: LiveDataService) {
    this.productionRate$ = this.live.latestFor("factory/machine1/energy").pipe(map((m) => m?.value ?? 1800));
    this.oee$ = this.live.latestFor("factory/machine1/status").pipe(map(() => 92));
    this.downtime$ = this.live.latestFor("factory/machine1/status").pipe(map(() => 12));
    this.energy$ = this.live.latestFor("factory/machine1/energy").pipe(map((m) => m?.value ?? 320));

    // Map realistic ranges to fill the chart.
    // We maintain a history of 30 points for a smooth sliding window
    this.tempPoints$ = this.pathDataFor("factory/machine1/temperature", 70, 80);
    this.vibePoints$ = this.pathDataFor("factory/machine1/vibration", 2, 6);

    this.avgLoad$ = this.live.latestFor("factory/machine1/energy").pipe(
      map((m) => Math.round(((m?.value as number) ?? 0) / 10))
    );
    this.peakEnergy$ = this.live.latestFor("factory/machine1/energy").pipe(
      map((m) => ((m?.value as number) ?? 0) + 5)
    );
    this.humidity$ = this.live.latestFor("factory/environment/humidity").pipe(map((m) => m?.value ?? 45));
  }

  setFilter(f: "Day" | "Week" | "Month") {
    this.filter = f;
  }

  // Generates { stroke: string, fill: string } for path d attributes
  private pathDataFor(topic: string, min = 0, max = 100) {
    const yMin = 30;
    const yMax = 190;
    const width = 420; // SVG viewBox width
    const pointsCount = 40; // Number of points to keep
    const stepX = width / (pointsCount - 1);

    return this.live.latestFor(topic).pipe(
      scan<any, number[]>((acc, msg) => {
        const val = Number(msg?.value ?? min);
        // Keep last N points
        const next = [...acc, val];
        // If we haven't filled the window yet, just keep growing
        if (next.length <= pointsCount) return next;
        // Otherwise, slide window
        return next.slice(-pointsCount);
      }, []), // Start empty to avoid "flatline of zeros"
      map((values) => {
        // Map values to coordinates
        const points = values.map((v, i) => {
          const clamped = Math.max(min, Math.min(max, v));
          const norm = (clamped - min) / (max - min || 1);
          const y = yMin + (yMax - yMin) * (1 - norm);
          return [i * stepX, y];
        });

        return {
          stroke: this.svgPath(points, false),
          fill: this.svgPath(points, true, yMax) // Close path for fill
        };
      })
    );
  }

  private svgPath(points: number[][], closeParams: boolean, height: number = 0): string {
    if (!points.length) return "";

    // Start
    let d = `M ${points[0][0]},${points[0][1]}`;

    // Simple Line join
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i][0]},${points[i][1]}`;
    }

    if (closeParams) {
      // Close the path down to the bottom for gradient fill
      const lastX = points[points.length - 1][0];
      const firstX = points[0][0];
      // Draw down to baseline at last X, then across to first X at baseline, then close
      d += ` V ${height} H ${firstX} Z`;
    }

    return d;
  }
}
