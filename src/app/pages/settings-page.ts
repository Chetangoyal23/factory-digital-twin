import { CommonModule } from "@angular/common";
import { Component, signal } from "@angular/core";

@Component({
  selector: "app-settings-page",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="card-dark rounded-2xl border border-[#1f2f4b] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.32)]">
          <h3 class="text-lg font-semibold text-white mb-3">User Profile</h3>
          <div class="space-y-2 text-sm text-gray-200">
            <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">Name: <span class="text-white font-semibold">Operator</span></div>
            <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">Role: <span class="text-white font-semibold">Admin</span></div>
          </div>
        </div>
        <div class="card-dark rounded-2xl border border-[#10301f] bg-gradient-to-br from-[#0f2f24] to-[#0a1f17] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.32)]">
          <h3 class="text-lg font-semibold text-white mb-3">Plant Configuration</h3>
          <div class="space-y-2 text-sm text-gray-200">
            <div class="p-3 rounded-lg border border-[#163128] bg-white/5">Site: <span class="text-white font-semibold">Factory A</span></div>
            <div class="p-3 rounded-lg border border-[#163128] bg-white/5">Line: <span class="text-white font-semibold">Line B</span></div>
          </div>
        </div>
      </div>

      <div class="card-dark rounded-2xl border border-[#1f2f4b] bg-gradient-to-br from-[#0f1e33] to-[#0b1424] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
        <h3 class="text-lg font-semibold text-white mb-3">Sensor Thresholds</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-200">
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">Vibration: <span class="text-amber-300">{{ vibration() }} mm/s</span></div>
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">Temperature: <span class="text-amber-300">{{ temperature() }} °C</span></div>
          <div class="p-3 rounded-lg border border-[#1f2f4b] bg-white/5">Energy: <span class="text-amber-300">{{ energy() }} kWh</span></div>
        </div>
      </div>

      <div class="card-dark rounded-2xl border border-[#2a1a10] bg-gradient-to-br from-[#2f210d] to-[#1a0f07] p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]">
        <h3 class="text-lg font-semibold text-white mb-3">Notification Preferences</h3>
        <div class="space-y-2 text-sm text-gray-200">
          <label class="flex items-center justify-between">
            <span>Email</span>
            <input type="checkbox" [checked]="email()" (change)="email.set($event.target.checked)" class="accent-cyan-400" />
          </label>
          <label class="flex items-center justify-between">
            <span>SMS</span>
            <input type="checkbox" [checked]="sms()" (change)="sms.set($event.target.checked)" class="accent-cyan-400" />
          </label>
          <label class="flex items-center justify-between">
            <span>App</span>
            <input type="checkbox" [checked]="app()" (change)="app.set($event.target.checked)" class="accent-cyan-400" />
          </label>
        </div>
      </div>
    </div>
  `
})
export class SettingsPageComponent {
  vibration = signal(5.5);
  temperature = signal(75);
  energy = signal(320);

  email = signal(true);
  sms = signal(false);
  app = signal(true);
}
