import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-support-page',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="text-center mb-10">
        <h2 class="text-3xl font-bold text-white mb-2">Help & Support</h2>
        <p class="text-gray-400">Get assistance with your Digital Twin system</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Contact Card -->
        <div class="card-dark p-6 rounded-2xl border border-dark-600/70 bg-gradient-to-br from-[#0f172a] to-[#0b1221]">
          <h3 class="text-xl font-semibold text-white mb-4">Direct Support</h3>
          <p class="text-gray-400 text-sm mb-6">Our engineering team is available 24/7 for critical system alerts.</p>
          
          <div class="space-y-4">
            <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <div class="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <p class="text-xs text-gray-400">Emergency Hotline</p>
                <p class="text-white font-mono">+1 (555) 019-2834</p>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <div class="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-300">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <p class="text-xs text-gray-400">Technical Email</p>
                <p class="text-white">support@aether-twin.io</p>
              </div>
            </div>
          </div>
        </div>

        <!-- FAQ Card -->
        <div class="card-dark p-6 rounded-2xl border border-dark-600/70 bg-gradient-to-br from-[#0f172a] to-[#0b1221]">
          <h3 class="text-xl font-semibold text-white mb-4">Quick Diagnostic</h3>
          <p class="text-gray-400 text-sm mb-6">Common troubleshooting steps for connectivity issues.</p>
          
          <div class="space-y-3">
            <details class="p-3 rounded-xl bg-white/5 border border-white/5 group">
              <summary class="text-gray-200 text-sm font-medium cursor-pointer flex justify-between items-center">
                MQTT Bridge Disconnected
                <span class="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p class="mt-2 text-xs text-gray-400 leading-relaxed">Ensure the WebSocket bridge service (port 8081) is running. Check network firewall rules allowing WS/WSS traffic.</p>
            </details>
            <details class="p-3 rounded-xl bg-white/5 border border-white/5 group">
              <summary class="text-gray-200 text-sm font-medium cursor-pointer flex justify-between items-center">
                3D Model Not Spinning
                <span class="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p class="mt-2 text-xs text-gray-400 leading-relaxed">The model automatically stops if the machine status is 'Critical'. Reset the alarm state to resume animation.</p>
            </details>
            <details class="p-3 rounded-xl bg-white/5 border border-white/5 group">
              <summary class="text-gray-200 text-sm font-medium cursor-pointer flex justify-between items-center">
                Data Latency High
                <span class="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p class="mt-2 text-xs text-gray-400 leading-relaxed">Check your local network bandwidth. The system pushes updates every ~2s. High latency might indicate network congestion.</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SupportPageComponent { }
