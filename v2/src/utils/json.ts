import type { Device } from "../models/device.js";
import {
  isDeviceArray,
  isValidHostname,
  isValidID,
  isValidIP,
  isValidMAC,
} from "./validators.js";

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

export async function importDevices(file: File): Promise<Device[]> {
  const contents = await file.text();
  const parsedDevices: unknown = JSON.parse(contents);

  if (!isDeviceArray(parsedDevices)) {
    throw new Error("Invalid inventory: Could not validate JSON");
  }

  parsedDevices.forEach((device) => {
    device.mac = device.mac.toUpperCase();
    device.id = device.id.toLowerCase();
  });

  const ips = parsedDevices.map((device) => device.ip);
  const ids = parsedDevices.map((device) => device.id);
  const ipSet = new Set(ips);
  const idSet = new Set(ids);

  if (
    !parsedDevices.every((device) => {
      return (
        isValidHostname(device.hostname) &&
        isValidIP(device.ip) &&
        isValidMAC(device.mac) &&
        isValidID(device.id)
      );
    })
  ) {
    throw new Error("Invalid inventory: Invalid device data");
  }

  if (ips.length !== ipSet.size) {
    throw new Error("Invalid inventory: Duplicate IP addresses");
  }

  if (ids.length !== idSet.size) {
    throw new Error("Invalid inventory: Duplicate device ID's");
  }

  return parsedDevices;
}
