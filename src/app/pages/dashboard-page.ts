import { Component } from "@angular/core";
import { MetricCardComponent } from "../components/metric-card";
import { DigitalTwinViewComponent } from "../components/digital-twin-view";
import { MotorLoadChartComponent } from "../components/motor-load-chart";
import { AlertsTimelineComponent } from "../components/alerts-timeline";
import { EnergyOptimizationComponent } from "../components/energy-optimization";
import { TemperatureChartComponent } from "../components/temperature-chart";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  imports: [
    MetricCardComponent,
    DigitalTwinViewComponent, // Standalone 3D View
    MotorLoadChartComponent,
    AlertsTimelineComponent,
    EnergyOptimizationComponent,
    TemperatureChartComponent
  ],
  template: `
    <div class="space-y-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <app-metric-card label="Energy Usage" value="3,480" unit="kWh" icon="energy" iconClass="bg-cyan-500/15 text-cyan-300"></app-metric-card>
        <app-metric-card label="Water Consumption" value="1,250" unit="m³" icon="water" iconClass="bg-blue-500/15 text-blue-300"></app-metric-card>
        <app-metric-card label="Overall Health" value="98.5%" icon="health" iconClass="bg-emerald-500/15 text-emerald-300"></app-metric-card>
        <app-metric-card label="Active Alerts" value="3" icon="alerts" iconClass="bg-red-500/15 text-red-300"></app-metric-card>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div class="xl:col-span-2 space-y-6">
          <div class="h-[480px]">
            <app-digital-twin-view></app-digital-twin-view>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="h-64 card-dark rounded-2xl border border-dark-600/70 flex flex-col justify-between bg-gradient-to-br from-[#12314b] to-[#0b1d32]">
              <div class="flex justify-between items-center px-4 pt-4">
                <h4 class="text-lg font-semibold text-white">Predictive Health Score</h4>
                <span class="text-xs text-gray-400">Live</span>
              </div>
              <div class="flex-1 flex items-center justify-center text-cyan-300 text-5xl font-black">92%</div>
              <p class="text-xs text-gray-400 px-4 pb-4 text-center">Conveyor Motor C-13 is operating optimally.</p>
            </div>
            <div class="h-64 card-dark rounded-2xl border border-dark-600/70 flex flex-col justify-between bg-gradient-to-br from-[#2f210d] to-[#1a0f07]">
              <div class="flex justify-between items-center px-4 pt-4">
                <h4 class="text-lg font-semibold text-white">Failure Probability (12hr)</h4>
                <span class="text-xs text-amber-300">+2%</span>
              </div>
              <div class="flex-1 flex items-center justify-center text-amber-300 text-5xl font-black">8%</div>
              <p class="text-xs text-gray-400 px-4 pb-4 text-center">Slight increase in bearing wear detected.</p>
            </div>
          </div>

          <div class="h-48">
            <app-energy-optimization></app-energy-optimization>
          </div>
        </div>

        <div class="space-y-4 self-start">
          <div class="rounded-[22px] overflow-hidden border border-[#1a2740] bg-gradient-to-br from-[#0e1f35] via-[#0a1729] to-[#050c18] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <div class="p-5 pb-4">
              <app-temperature-chart></app-temperature-chart>
            </div>
          </div>

          <div class="rounded-[22px] overflow-hidden border border-[#1a2740] bg-gradient-to-br from-[#0e1f35] via-[#0a1729] to-[#050c18] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <div class="p-5 pb-4 bg-gradient-to-b from-[#123253] via-[#0f2945] to-transparent">
              <app-motor-load-chart></app-motor-load-chart>
            </div>
            <div class="border-t border-[#1f2f4b] px-5 py-4 bg-gradient-to-b from-transparent via-[#0a1729] to-[#050c18]">
              <app-alerts-timeline></app-alerts-timeline>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardPageComponent { }
