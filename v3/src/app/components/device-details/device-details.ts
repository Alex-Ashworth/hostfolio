import { afterNextRender, Component, ElementRef, input, output, viewChild } from '@angular/core';
import type { Device } from '../../models/device';

@Component({
  imports: [],
  selector: 'app-device-details',
  styleUrl: './device-details.css',
  templateUrl: './device-details.html',
})
export class DeviceDetails {
  readonly device = input.required<Device>();
  readonly modal = viewChild.required<ElementRef<HTMLDialogElement>>('deviceDialog');
  readonly modalClosed = output<void>();

  protected onClose(): void {
    this.modalClosed.emit();
  }

  protected showDeviceDetails(): void {
    this.modal().nativeElement.showModal();
  }

  constructor() {
    afterNextRender(() => {
      this.showDeviceDetails();
    });
  }
}
