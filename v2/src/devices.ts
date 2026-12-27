import type { Device } from "./models/device.js";
import type { NewDevice } from "./models/device.js";
import { isValidHostname, isValidIP, isValidMAC } from "./utils/validators.js";

let defaultDevices: NewDevice[] = [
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

let devices: Device[] = defaultDevices.map((device) => ({
  ...device,
  id: crypto.randomUUID(),
}));
