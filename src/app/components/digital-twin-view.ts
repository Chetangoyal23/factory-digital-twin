import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Observable, combineLatest, interval, map, startWith } from "rxjs";
import { LiveDataService } from "../services/live-data.service";

type TwinStatus = "Nominal" | "Attention" | "Critical";

interface SensorSnapshot {
  vibration: number;
  temperature: number;
  load: number;
  status: TwinStatus;
}

@Component({
  selector: "app-digital-twin-view",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card-dark h-full flex flex-col rounded-2xl overflow-hidden border border-dark-600/70 bg-gradient-to-br from-[#0f172a] to-[#0b1221] shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
      <div class="px-5 pt-4 pb-3 flex items-center justify-between">
        <div>
          <h3 class="text-xl font-semibold text-white tracking-tight">3D Digital Twin View</h3>
          <p class="text-[11px] text-gray-500 mt-1">Factory sensor mesh · camera orbit</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            class="text-[11px] px-3 py-1 rounded-full border border-cyan-500/40 text-cyan-200 bg-white/5 hover:bg-white/10 transition"
            (click)="toggleSpin()"
          >
            {{ spinning ? "Pause" : "Play" }}
          </button>
          <span class="text-xs text-cyan-300">Live</span>
        </div>
      </div>

      <ng-container *ngIf="sensor$ | async as sensor">
        <div class="flex-1 mx-5 mb-5 rounded-xl overflow-hidden relative border border-dark-700/80 bg-[#0a1324]">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,214,214,0.08),transparent_45%),radial-gradient(circle_at_70%_60%,rgba(96,165,250,0.08),transparent_45%)]"></div>
          <div class="absolute inset-0 opacity-70 bg-[linear-gradient(120deg,rgba(6,214,214,0.07)_0%,rgba(59,130,246,0.05)_100%)]"></div>
          <div class="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.02)_0,rgba(255,255,255,0.02)_2px,transparent_2px,transparent_12px)]"></div>

          <div class="relative z-10 w-full h-full perspective">
            <div class="twin-stage" [class.spin]="spinning && sensor.status !== 'Critical'">
              <div class="slice slice-a"></div>
              <div class="slice slice-b"></div>
              <div class="slice slice-c"></div>
            </div>

            <div class="sensor sensor-a">
              <div class="pulse"></div>
              <span class="label">Vibration</span>
              <span class="value" [ngClass]="valueClass(sensor.vibration, 'vibration')">{{ sensor.vibration }} mm/s</span>
            </div>
            <div class="sensor sensor-b">
              <div class="pulse"></div>
              <span class="label">Temp</span>
              <span class="value" [ngClass]="valueClass(sensor.temperature, 'temperature')">{{ sensor.temperature }} °C</span>
            </div>
            <div class="sensor sensor-c">
              <div class="pulse"></div>
              <span class="label">Load</span>
              <span class="value text-cyan-300">{{ sensor.load }}%</span>
            </div>

            <div class="absolute bottom-4 left-4 bg-black/45 backdrop-blur-sm border border-white/5 rounded-xl px-4 py-3 text-xs text-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
              <p class="text-cyan-200 font-semibold">DT-01 · Conveyor Motor</p>
              <p class="text-gray-400 mt-1">Cameras 4/4 · Stream synced</p>
              <p class="mt-1" [ngClass]="statusClass(sensor.status)">Status: {{ sensor.status }}</p>
            </div>
          </div>
        </div>
      </ng-container>

      <div class="grid grid-cols-2 gap-4 px-5 pb-5">
        <div class="bg-dark-800/90 rounded-xl p-4 border border-dark-700">
          <p class="text-gray-400 text-xs mb-1">Predictive Health Score</p>
          <p class="text-2xl font-bold text-cyan-300">92%</p>
          <p class="text-gray-500 text-xs mt-1">Conveyor Motor C-13 operating optimally.</p>
        </div>
        <div class="bg-dark-800/90 rounded-xl p-4 border border-dark-700">
          <p class="text-gray-400 text-xs mb-1">Failure Probability (12hr)</p>
          <div class="flex items-center gap-2">
            <p class="text-2xl font-bold text-amber-300">8%</p>
            <p class="text-amber-300 text-xs">Increased by 2%</p>
          </div>
          <p class="text-gray-500 text-xs mt-1">Slight increase in bearing wear detected.</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .perspective {
        perspective: 1200px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .twin-stage {
        position: relative;
        width: 420px;
        height: 220px;
        transform-style: preserve-3d;
        transform: rotateX(28deg) rotateY(-18deg) translateY(-10px);
        transition: transform 0.8s ease;
      }
      .twin-stage.spin {
        animation: orbit 18s linear infinite;
      }
      @keyframes orbit {
        from { transform: rotateX(28deg) rotateY(-18deg) translateY(-10px); }
        to { transform: rotateX(28deg) rotateY(342deg) translateY(-10px); }
      }
      .slice {
        position: absolute;
        width: 320px;
        height: 140px;
        background: linear-gradient(135deg, rgba(37,155,255,0.25), rgba(0,229,255,0.12));
        border: 1px solid rgba(255,255,255,0.08);
        box-shadow: 0 0 24px rgba(0,229,255,0.18);
        transform-style: preserve-3d;
      }
      .slice-a { transform: translate3d(-40px, 20px, -40px) rotateX(90deg); }
      .slice-b { transform: translate3d(10px, -10px, 20px) rotateX(90deg); background: linear-gradient(135deg, rgba(168,85,247,0.25), rgba(59,130,246,0.12)); }
      .slice-c { transform: translate3d(-20px, 50px, 70px) rotateX(90deg); background: linear-gradient(135deg, rgba(16,185,129,0.28), rgba(14,165,233,0.12)); }

      .sensor {
        position: absolute;
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 8px 10px;
        background: rgba(0,0,0,0.42);
        border: 1px solid rgba(255,255,255,0.06);
        border-radius: 10px;
        backdrop-filter: blur(6px);
      }
      .sensor .label { color: #cbd5e1; font-size: 11px; letter-spacing: 0.01em; }
      .sensor .value { font-size: 12px; font-weight: 700; }
      .sensor .pulse {
        width: 10px;
        height: 10px;
        border-radius: 9999px;
        background: rgba(16,185,129,0.9);
        box-shadow: 0 0 12px rgba(16,185,129,0.55);
        margin-bottom: 4px;
        animation: pulse 2.4s ease-in-out infinite;
      }
      .sensor-b .pulse { background: rgba(251,191,36,0.9); box-shadow: 0 0 12px rgba(251,191,36,0.6); }
      .sensor-c .pulse { background: rgba(34,211,238,0.9); box-shadow: 0 0 12px rgba(34,211,238,0.6); }
      .sensor-a { top: 26%; left: 18%; }
      .sensor-b { top: 18%; right: 22%; }
      .sensor-c { bottom: 24%; left: 42%; }

      @keyframes pulse {
        0% { transform: scale(0.9); opacity: 0.8; }
        50% { transform: scale(1.15); opacity: 1; }
        100% { transform: scale(0.9); opacity: 0.8; }
      }
    `
  ]
})
export class DigitalTwinViewComponent {
  spinning = true;
  sensor$: Observable<SensorSnapshot>;

  constructor(private liveData: LiveDataService) {
    this.sensor$ = combineLatest([
      this.liveData.latestFor("factory/machine1/vibration").pipe(map(m => (m?.value as number) ?? 0)),
      this.liveData.latestFor("factory/machine1/temperature").pipe(map(m => (m?.value as number) ?? 0)),
      this.liveData.latestFor("factory/machine1/energy").pipe(map(m => (m?.value as number) ?? 0)),
      this.liveData.latestFor("factory/machine1/status").pipe(map(m => (m?.value as string) ?? "Nominal"))
    ]).pipe(
      map(([vibration, temperature, energy, statusRaw]) => {
        // If data is missing (0/0/0), show defaults or keep 0
        // We can fallback to the mock defaults if 0 to avoid ugly UI on initial load
        const v = vibration || 0;
        const t = temperature || 0;
        const l = energy || 0;

        // Normalize or format
        // Note: User's mock had vibration ~4.8-6.0, Temp ~72-76, Load ~78-90
        // We assume incoming data is already in correct units.
        // If not, we might need scaling. But for now, direct mapping.

        // Determine status from string or derive if "Nominal"/"Attention" not provided directly
        // If statusRaw is a string like "running" or "stopped", map to TwinStatus
        let validStatus: TwinStatus = "Nominal";
        if (['Attention', 'Critical', 'Nominal'].includes(statusRaw)) {
          validStatus = statusRaw as TwinStatus;
        } else {
          // Fallback logic if status is random string or missing
          if (v > 5.5 || t > 75) validStatus = "Attention";
        }

        return {
          vibration: v,
          temperature: t,
          load: l,
          status: validStatus
        };
      })
    );
  }

  toggleSpin() {
    this.spinning = !this.spinning;
  }

  statusClass(status: TwinStatus) {
    if (status === "Critical") return "text-red-300";
    if (status === "Attention") return "text-amber-300";
    return "text-emerald-300";
  }

  valueClass(val: number, type: "vibration" | "temperature") {
    if (type === "vibration") {
      if (val > 5.5) return "text-amber-300";
      return "text-emerald-300";
    }
    if (val > 75) return "text-amber-300";
    return "text-emerald-300";
  }
}
