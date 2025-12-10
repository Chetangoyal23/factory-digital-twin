import { CommonModule, NgClass } from "@angular/common";
import { Component } from "@angular/core";
import { BehaviorSubject, Observable, combineLatest, filter, map, scan, startWith } from "rxjs";
import { LiveDataService, LiveMessage } from "../services/live-data.service";

type Severity = "Critical" | "Medium" | "Low";

@Component({
  selector: "app-alerts-page",
  standalone: true,
  imports: [CommonModule, NgClass],
  template: `
    <div class="space-y-6">
      <div class="flex items-center gap-3">
        <span class="text-white font-semibold text-sm">Severity:</span>
        <button
          *ngFor="let s of severities"
          (click)="setSeverity(s)"
          class="px-3 py-1 rounded-full border text-xs"
          [ngClass]="activeSeverity === s ? 'border-cyan-400 text-cyan-200 bg-white/5' : 'border-[#1f2f4b] text-gray-400'"
        >
          {{ s }}
        </button>
        <span class="text-[11px] text-cyan-300 uppercase ml-auto">MQTT via WebSocket</span>
      </div>

      <div class="card-dark rounded-2xl border border-[#1f2f4b] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-white">Real-time Alerts</h3>
          <span class="text-xs text-gray-400">Streaming from factory/alerts</span>
        </div>

        <div class="space-y-3" *ngIf="alerts$ | async as alerts">
          <div *ngFor="let alert of alerts" class="p-4 rounded-xl border border-[#1f2f4b] bg-white/5 flex gap-3 items-start">
            <span class="w-2 h-2 rounded-full mt-1.5" [ngClass]="dot(severityOf(alert))"></span>
            <div class="flex-1">
              <p class="text-white font-semibold">{{ machineOf(alert) }} · {{ reasonOf(alert) }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ alert.ts | date:'shortTime' }} · {{ alert.topic }}</p>
            </div>
            <div class="flex gap-2 text-xs">
              <button class="px-3 py-1 rounded border border-cyan-500/50 text-cyan-200">Acknowledge</button>
              <button class="px-3 py-1 rounded border border-emerald-500/50 text-emerald-200">Resolve</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AlertsPageComponent {
  severities: Severity[] = ["Critical", "Medium", "Low"];
  activeSeverity: Severity = "Critical";

  private feed$: Observable<LiveMessage>;
  private severity$ = new BehaviorSubject<Severity>(this.activeSeverity);

  alerts$: Observable<LiveMessage[]>;

  constructor(private live: LiveDataService) {
    this.feed$ = this.live.messages$.pipe(filterByTopic("factory/alerts"));
    this.alerts$ = combineLatest([this.feed$, this.severity$]).pipe(
      scan<[LiveMessage, Severity], LiveMessage[]>((acc, [msg, sev]) => {
        const next = [msg, ...acc].slice(0, 30);
        return next.filter((m) => this.matchSeverity(m, sev));
      }, [] as LiveMessage[]),
      startWith([] as LiveMessage[])
    );
  }

  setSeverity(sev: Severity) {
    this.activeSeverity = sev;
    this.severity$.next(sev);
  }

  matchSeverity(msg: LiveMessage, sev: Severity) {
    const s = this.severityOf(msg) || "Low";
    if (sev === "Critical") return s === "Critical";
    if (sev === "Medium") return s === "Medium";
    return true;
  }

  dot(sev: Severity | undefined) {
    if (sev === "Critical") return "bg-red-500";
    if (sev === "Medium") return "bg-amber-400";
    return "bg-emerald-400";
  }

  severityOf(msg: LiveMessage): Severity | undefined {
    const val: any = msg.value;
    return (msg.meta?.["severity"] as Severity) || val?.severity || undefined;
  }

  machineOf(msg: LiveMessage): string {
    const val: any = msg.value;
    return (msg.meta?.["machine"] as string) || val?.machine || "Unknown";
  }

  reasonOf(msg: LiveMessage): string {
    const val: any = msg.value;
    return (msg.meta?.["reason"] as string) || val?.reason || "Alert";
  }
}

function filterByTopic(topic: string) {
  return (source: Observable<LiveMessage>) => source.pipe(filter((m) => m.topic === topic));
}
