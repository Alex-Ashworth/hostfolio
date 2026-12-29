import { isDeviceArray } from "./utils/validators.js";
import {
  DEVICE_STORAGE_KEY,
  loadStorage,
  saveStorage,
  storageKeyExists,
} from "./utils/storage.js";
import type { Device, NewDevice } from "./models/device.js";

const defaultDevices: NewDevice[] = [
  { hostname: "edge-router", ip: "192.0.2.1", mac: "02:10:00:00:00:01" },
  { hostname: "core-switch", ip: "192.0.2.2", mac: "02:10:00:00:00:02" },
  { hostname: "switch-east", ip: "192.0.2.3", mac: "02:10:00:00:00:03" },
  { hostname: "switch-west", ip: "192.0.2.4", mac: "02:10:00:00:00:04" },
  { hostname: "ap-lobby", ip: "192.0.2.5", mac: "02:10:00:00:00:05" },
  { hostname: "ap-gallery", ip: "192.0.2.6", mac: "02:10:00:00:00:06" },
  { hostname: "ap-studio", ip: "192.0.2.7", mac: "02:10:00:00:00:07" },
  { hostname: "ap-courtyard", ip: "192.0.2.8", mac: "02:10:00:00:00:08" },

  { hostname: "dns-primary", ip: "198.51.100.10", mac: "02:20:00:00:00:0A" },
  { hostname: "dns-secondary", ip: "198.51.100.11", mac: "02:20:00:00:00:0B" },
  { hostname: "fileserver", ip: "198.51.100.12", mac: "02:20:00:00:00:0C" },
  { hostname: "backup-vault", ip: "198.51.100.13", mac: "02:20:00:00:00:0D" },
  { hostname: "vm-catalog", ip: "198.51.100.14", mac: "02:20:00:00:00:0E" },
  { hostname: "vm-tickets", ip: "198.51.100.15", mac: "02:20:00:00:00:0F" },
  { hostname: "vm-web", ip: "198.51.100.16", mac: "02:20:00:00:00:10" },
  { hostname: "vm-monitor", ip: "198.51.100.17", mac: "02:20:00:00:00:11" },

  { hostname: "kiosk-lobby", ip: "203.0.113.20", mac: "02:30:00:00:00:14" },
  { hostname: "kiosk-east", ip: "203.0.113.21", mac: "02:30:00:00:00:15" },
  { hostname: "kiosk-west", ip: "203.0.113.22", mac: "02:30:00:00:00:16" },
  { hostname: "kiosk-cafe", ip: "203.0.113.23", mac: "02:30:00:00:00:17" },
  { hostname: "display-foyer", ip: "203.0.113.24", mac: "02:30:00:00:00:18" },
  { hostname: "display-hall", ip: "203.0.113.25", mac: "02:30:00:00:00:19" },
  { hostname: "projector-01", ip: "203.0.113.26", mac: "02:30:00:00:00:1A" },
  { hostname: "projector-02", ip: "203.0.113.27", mac: "02:30:00:00:00:1B" },

  { hostname: "desk-reception", ip: "203.0.113.30", mac: "02:40:00:00:00:1E" },
  { hostname: "desk-curator", ip: "203.0.113.31", mac: "02:40:00:00:00:1F" },
  { hostname: "desk-archives", ip: "203.0.113.32", mac: "02:40:00:00:00:20" },
  { hostname: "desk-studio", ip: "203.0.113.33", mac: "02:40:00:00:00:21" },
  { hostname: "printer-office", ip: "203.0.113.34", mac: "02:40:00:00:00:22" },
  { hostname: "printer-labels", ip: "203.0.113.35", mac: "02:40:00:00:00:23" },
  { hostname: "scanner-photo", ip: "203.0.113.36", mac: "02:40:00:00:00:24" },
  { hostname: "scanner-film", ip: "203.0.113.37", mac: "02:40:00:00:00:25" },
];

export function loadInventory(): Device[] {
  const storedDevices = loadStorage(DEVICE_STORAGE_KEY);
  let devices = isDeviceArray(storedDevices) ? storedDevices : [];
  if (!storageKeyExists(DEVICE_STORAGE_KEY)) {
    devices = defaultDevices.map((device) => ({
      ...device,
      mac: device.mac.toUpperCase(),
      id: crypto.randomUUID(),
    }));
    saveStorage(DEVICE_STORAGE_KEY, devices);
    return devices;
  }
  return devices;
}
