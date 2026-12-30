import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DeviceDetails } from './components/device-details/device-details';
import { Inventory } from './services/inventory';

@Component({
  imports: [DeviceDetails, RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('hostfolio');
  protected readonly inventory = inject(Inventory);
}
