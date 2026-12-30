import { Component, inject, input, output, signal } from '@angular/core';
import { DeviceCard } from '../../components/device-card/device-card';
import { DeviceDetails } from '../../components/device-details/device-details';
import { Inventory } from '../../services/inventory';

@Component({
  imports: [DeviceCard, DeviceDetails],
  selector: 'app-devices',
  styleUrl: './devices.css',
  templateUrl: './devices.html',
})
export class Devices {
  protected readonly inventory = inject(Inventory);
}
