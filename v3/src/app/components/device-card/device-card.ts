import { Component, input, output } from '@angular/core';
import type { Device } from '../../models/device';

@Component({
  imports: [],
  selector: 'app-device-card',
  styleUrl: './device-card.css',
  templateUrl: './device-card.html',
})
export class DeviceCard {
  readonly device = input.required<Device>();
  readonly selected = output<string>();

  protected selectCard(): void {
    this.selected.emit(this.device().id);
  }
}
