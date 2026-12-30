import { Service, signal } from '@angular/core';
import type { Device } from '../models/device';

@Service()
export class Inventory {
  readonly devices = signal<Device[]>([
    {
      hostname: 'web-server',
      ip: '192.0.2.10',
      mac: '02:00:00:00:00:01',
      id: crypto.randomUUID(),
    },
    {
      hostname: 'file-server',
      ip: '192.0.2.11',
      mac: '02:00:00:00:00:02',
      id: crypto.randomUUID(),
    },
    {
      hostname: 'lab-switch',
      ip: '192.0.2.12',
      mac: '02:00:00:00:00:03',
      id: crypto.randomUUID(),
    },
  ]);

  readonly selectedDevice = signal<Device | undefined>(undefined);
  handleSelection(id: string): void {
    const selectedDevice = this.devices().find((device) => device.id === id);
    if (selectedDevice === undefined) {
      return;
    }
    this.selectedDevice.set(selectedDevice);
  }

  clearSelection(): void {
    this.selectedDevice.set(undefined);
  }
}
