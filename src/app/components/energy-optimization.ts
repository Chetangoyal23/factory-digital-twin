import { Component } from '@angular/core';

@Component({
  selector: 'app-energy-optimization',
  standalone: true,
  template: `
    <div class="bg-dark-800 border border-dark-600 rounded-lg p-5 flex gap-4">
      <div class="text-4xl flex-shrink-0">💡</div>
      <div class="flex-1">
        <h4 class="text-white font-semibold mb-1">Energy Optimization</h4>
        <p class="text-sm text-gray-400">Suggestion: Reduce pump P-03 speed by 15% during off-peak hours to save 200 kWh daily.</p>
      </div>
    </div>
  `,
  styles: []
})
export class EnergyOptimizationComponent {}
