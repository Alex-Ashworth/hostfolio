import { Component, computed, inject, input, output, signal } from '@angular/core';
import type { Device } from '../../models/device';
import { Inventory } from '../../services/inventory';

@Component({
  imports: [],
  selector: 'app-device-search',
  styleUrl: './device-search.css',
  templateUrl: './device-search.html',
})
export class DeviceSearch {
  protected readonly inventory = inject(Inventory);
  protected readonly searchInput = signal<string>('');
  protected readonly searchResults = computed(() => {
    const devices = this.inventory.devices();
    const query = this.searchInput().toLowerCase();
    if (this.searchInput() === '') {
      return [];
    }
    return devices.filter(
      (device: Device) =>
        device.hostname.toLowerCase().includes(query) ||
        device.ip.toLowerCase().includes(query) ||
        device.mac.toLowerCase().includes(query),
    );
  });
  protected clearSearch() {
    this.searchInput.set('');
  }
}
