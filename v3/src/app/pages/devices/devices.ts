import { Component, signal } from '@angular/core';
import { Device } from '../../models/device';

@Component({
  imports: [],
  selector: 'app-devices',
  styleUrl: './devices.css',
  templateUrl: './devices.html',
})
export class Devices {
  protected readonly devices = signal<Device[]>([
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
}
