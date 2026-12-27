export interface Device {
  hostname: string;
  ip: string;
  mac: string;
  id: string;
}

export type NewDevice = Omit<Device, "id">;
