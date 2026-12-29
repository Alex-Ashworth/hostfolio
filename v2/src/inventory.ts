import { isDeviceArray } from "./utils/validators.js";
import {
  DEVICE_STORAGE_KEY,
  loadStorage,
  saveStorage,
  storageKeyExists,
} from "./utils/storage.js";
import type { Device, NewDevice } from "./models/device.js";

const defaultDevices: NewDevice[] = [
  {
    hostname: "Test-device1",
    ip: "1.1.1.1",
    mac: "a1:bb:cc:11:22:33",
  },
  {
    hostname: "Test-device2",
    ip: "1.1.1.2",
    mac: "a2:bb:cc:11:22:33",
  },
  {
    hostname: "Test-device3",
    ip: "1.1.1.3",
    mac: "a3:bb:cc:11:22:33",
  },
];

export function loadInventory(): Device[] {
  const storedDevices = loadStorage(DEVICE_STORAGE_KEY);
  let devices = isDeviceArray(storedDevices) ? storedDevices : [];
  if (!storageKeyExists(DEVICE_STORAGE_KEY)) {
    devices = defaultDevices.map((device) => ({
      ...device,
      id: crypto.randomUUID(),
    }));
    saveStorage(DEVICE_STORAGE_KEY, devices);
    return devices;
  }
  return devices;
}
