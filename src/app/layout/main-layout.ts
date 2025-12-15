import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../components/sidebar';
import { HeaderComponent } from '../components/header';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [RouterOutlet, SidebarComponent, HeaderComponent],
    template: `
    <div class="bg-[#040b18] min-h-screen">
      <app-sidebar></app-sidebar>
      <app-header></app-header>

      <main class="pt-12 pb-8 px-4 sm:px-6 md:px-8 md:ml-64 ml-0">
        <div class="max-w-7xl mx-auto">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `
})
export class MainLayoutComponent { }
