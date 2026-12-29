import type { Device } from "../models/device.js";

export function isValidHostname(hostname: string): boolean {
  if (hostname.length > 253) {
    return false;
  }
  const labels = hostname.split(".");
  return labels.every(
    (label) =>
      label !== "" &&
      /^[a-z0-9-]+$/i.test(label) &&
      !label.startsWith("-") &&
      !label.endsWith("-") &&
      label.length <= 63,
  );
}

export function isValidIP(ip: string): boolean {
  const octets = ip.split(".");
  return (
    octets.length === 4 &&
    octets.every((octet) =>
      /^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])$/.test(octet),
    )
  );
}

export function isValidMAC(mac: string): boolean {
  const octets = mac.split(":");
  return (
    octets.length === 6 && octets.every((octet) => /^[0-9a-f]{2}$/i.test(octet))
  );
}

export function isDevice(value: unknown): value is Device {
  return (
    typeof value === "object" &&
    value !== null &&
    "hostname" in value &&
    typeof value.hostname === "string" &&
    "ip" in value &&
    typeof value.ip === "string" &&
    "mac" in value &&
    typeof value.mac === "string" &&
    "id" in value &&
    typeof value.id === "string"
  );
}

export function isDeviceArray(value: unknown): value is Device[] {
  return Array.isArray(value) && value.every(isDevice);
}

export function isDuplicate<
  T extends { id: string | number },
  K extends keyof T,
>(items: readonly T[], key: K, value: T[K], excludeId?: T["id"]): boolean {
  return items.some((item) => item.id !== excludeId && item[key] === value);
}
