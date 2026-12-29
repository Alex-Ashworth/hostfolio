import type { Device } from "../models/device.js";

export function exportDevices(devices: Device[]): void {
  const exportedDevices = JSON.stringify(devices, null, 2);
  const exportFile = new Blob([exportedDevices], { type: "application/json" });
  const exportUrl = URL.createObjectURL(exportFile);
  const exportLink = document.createElement("a");
  exportLink.href = exportUrl;
  exportLink.download = "device-export.json";
  exportLink.click();
  setTimeout(() => {
    URL.revokeObjectURL(exportUrl);
  }, 1000);
}
