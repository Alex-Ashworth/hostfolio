import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DeviceDetails } from './components/device-details/device-details';
import { DeviceSearch } from './components/device-search/device-search';
import { Inventory } from './services/inventory';

@Component({
  imports: [DeviceDetails, DeviceSearch, RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly inventory = inject(Inventory);
  protected readonly title = signal('hostfolio');
}
