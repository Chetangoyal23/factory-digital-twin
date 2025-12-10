import { CommonModule, NgClass } from "@angular/common";
import { Component } from "@angular/core";
import { LiveDataService } from "../services/live-data.service";
import { map } from "rxjs";

@Component({
  selector: "app-maintenance-page",
  standalone: true,
  imports: [CommonModule, NgClass],
  template: `
    <div class="space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div *ngFor="let machine of machines" class="card-dark rounded-2xl border border-[#1f2f4b] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.32)]">
          <div class="flex items-center justify-between">
            <p class="text-white font-semibold">{{ machine.name }}</p>
            <span class="text-xs px-2 py-1 rounded-full border border-white/10" [ngClass]="badge(machine.status)">
              {{ machine.status }}
            </span>
          </div>
          <p class="text-gray-400 text-xs mt-2">Health</p>
          <div class="mt-2 h-2 rounded-full bg-dark-800/70 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-emerald-400 to-cyan-300" [style.width.%]="machine.health$ | async"></div>
          </div>
          <p class="text-xs text-gray-500 mt-2">Live sensor: {{ machine.sensor$ | async }}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="card-dark rounded-2xl border border-[#2a1a10] bg-gradient-to-br from-[#2f210d] to-[#1a0f07] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
          <h3 class="text-lg font-semibold text-white mb-4">Predictive Maintenance</h3>
          <p class="text-4xl font-black text-amber-300">{{ failureProb$ | async }}%</p>
          <p class="text-xs text-gray-400 mt-2">Based on live vibration + temp.</p>
        </div>
        <div class="card-dark rounded-2xl border border-[#12304a] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
          <h3 class="text-lg font-semibold text-white mb-4">Upcoming Maintenance</h3>
          <div class="space-y-3 text-sm text-gray-200">
            <div *ngFor="let item of schedule" class="p-3 rounded-xl border border-[#1f2f4b] bg-white/5 flex justify-between">
              <div>
                <p class="font-medium text-white">{{ item.task }}</p>
                <p class="text-xs text-gray-500">{{ item.when }}</p>
              </div>
              <span class="text-emerald-300">{{ item.owner }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card-dark rounded-2xl border border-[#1f2f4b] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-white">Live Indicators</h3>
          <span class="text-xs text-cyan-300">MQTT via WebSocket</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-200">
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">
            <p class="font-medium text-white">Temperature</p>
            <p class="text-emerald-300 text-lg">{{ temp$ | async }} °C</p>
          </div>
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">
            <p class="font-medium text-white">Vibration</p>
            <p class="text-emerald-300 text-lg">{{ vibe$ | async }} mm/s</p>
          </div>
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">
            <p class="font-medium text-white">Load</p>
            <p class="text-emerald-300 text-lg">{{ load$ | async }} %</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class MaintenancePageComponent {
  temp$;
  vibe$;
  load$;
  failureProb$;

  machines;

  schedule = [
    { task: "Inspect Motor C-13 bearings", when: "Due in 6h", owner: "Priya" },
    { task: "Calibrate vibration sensors", when: "Tomorrow 09:00", owner: "Adnan" },
    { task: "Filter replacement Line B", when: "Fri 14:00", owner: "Ravi" }
  ];

  constructor(private live: LiveDataService) {
    this.temp$ = this.live.latestFor("factory/machine1/temperature").pipe(map((m) => m?.value ?? 72));
    this.vibe$ = this.live.latestFor("factory/machine1/vibration").pipe(map((m) => m?.value ?? 2.8));
    this.load$ = this.live.latestFor("factory/machine1/energy").pipe(
      map((m) => Math.round(((m?.value as number) ?? 0) / 4))
    );
    this.failureProb$ = this.vibe$.pipe(map((v: any) => Math.min(25 + Number(v) * 3, 90)));

    this.machines = [
      {
        name: "Motor C-13",
        status: "Healthy",
        health$: this.load$.pipe(map((l: any) => Math.min(100, Number(l) + 10))),
        sensor$: this.vibe$
      },
      {
        name: "Pump P-02",
        status: "Warning",
        health$: this.vibe$.pipe(map((v: any) => 70 + (3 - Number(v)) * 5)),
        sensor$: this.temp$
      },
      {
        name: "Compressor A",
        status: "Healthy",
        health$: this.temp$.pipe(map((t: any) => 85 - Math.max(0, Number(t) - 72) * 2)),
        sensor$: this.load$
      }
    ];
  }

  badge(status: string) {
    if (status === "Warning") return "text-amber-300 border-amber-500/40";
    if (status === "Critical") return "text-red-300 border-red-500/40";
    return "text-emerald-300 border-emerald-500/40";
  }
}
