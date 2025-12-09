import { Component } from "@angular/core";
import { CommonModule, NgClass, NgFor } from "@angular/common";

interface AlertItem {
  iconPath: string;
  badgeClass: string;
  title: string;
  titleClass: string;
  subtitle: string;
  description: string;
}

@Component({
  selector: "app-alerts-timeline",
  standalone: true,
  imports: [CommonModule, NgFor, NgClass],
  template: `
    <div class="h-full flex flex-col">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-base font-semibold text-[#e7f2ff] tracking-tight">Alerts & Events Timeline</h3>
        <span class="text-[10px] uppercase tracking-wide text-[#6b88ab]">Live</span>
      </div>

      <div class="relative flex-1 overflow-hidden pt-1">
        <div class="relative space-y-6">
          <div *ngFor="let alert of alerts; let last = last" class="relative flex items-start gap-3 pl-[54px]">
            <div
              class="absolute left-[7px] top-0 w-[42px] h-[42px] rounded-full flex items-center justify-center shadow-[0_10px_22px_rgba(0,0,0,0.42)] border border-white/5"
              [ngClass]="alert.badgeClass"
            >
              <svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path [attr.d]="alert.iconPath" />
              </svg>
            </div>

            <div class="flex-1">
              <p class="text-[16px] font-semibold leading-tight" [ngClass]="alert.titleClass">{{ alert.title }}</p>
              <p class="text-[13px] text-[#8aa4c1] font-medium mt-1.5 leading-snug">{{ alert.subtitle }}</p>
            </div>

            <div
              *ngIf="!last"
              class="absolute left-[28px] top-[42px] w-[2px] h-[calc(100%-30px)] bg-[#20334c]"
            ></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AlertsTimelineComponent {
  alerts: AlertItem[] = [
    {
      iconPath: "M12 2c.35 0 .68.18.86.49l9 16c.18.31.18.69 0 1-.18.31-.51.51-.86.51H3c-.35 0-.68-.2-.86-.51a1 1 0 0 1 0-1l9-16c.18-.31.51-.49.86-.49Zm1 16v-2h-2v2h2Zm0-4V9h-2v5h2Z",
      badgeClass: "bg-gradient-to-br from-red-500 to-rose-500",
      title: "High Vibration Alert on Motor M-08",
      titleClass: "text-red-300",
      subtitle: "06:02:15 AM - Threshold exceeded (5.2 mm/s)",
      description: "Triggered - Motor load spike detected",
    },
    {
      iconPath: "M19.14 12.94a1 1 0 0 0-1.35-.45l-1.22.61-2.07-1.04-.92.92 1.04 2.07-.61 1.22a1 1 0 0 0 .45 1.35l1.04.52a1 1 0 0 0 1.35-.45l2.34-4.68a1 1 0 0 0-.45-1.35l-1.04-.52ZM10.59 3.41 9.17 4.83 5.34 1 3.93 2.41 7.76 6.24 6.34 7.66l2.12 2.12-5.3 5.3a1 1 0 0 0 0 1.41l1.41 1.41a1 1 0 0 0 1.41 0l5.3-5.3 2.12 2.12 1.42-1.42-2.12-2.12 1.41-1.41-4.95-4.95 1.42-1.42-2.12-2.12Z",
      badgeClass: "bg-gradient-to-br from-amber-500 to-yellow-500",
      title: "Maintenance Due: Pump P-02",
      titleClass: "text-amber-300",
      subtitle: "05:45:00 AM - Lubrication required",
      description: "Scheduled - Work order queued",
    },
    {
      iconPath: "M9 16.17 4.83 12l-1.42 1.41L9 19l12-12-1.41-1.41z",
      badgeClass: "bg-gradient-to-br from-emerald-500 to-teal-500",
      title: "System Check Complete",
      titleClass: "text-emerald-300",
      subtitle: "05:30:00 AM - All systems nominal",
      description: "Automated - Diagnostics passed",
    },
  ];
}
