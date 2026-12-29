import type { Device } from "../models/device.js";

const elements = createDeviceDialog();

function createDeviceDialog() {
  const card = document.body.appendChild(document.createElement("dialog"));
  card.id = "device-dialog";

  const title = card.appendChild(document.createElement("h3"));
  title.id = "dd-title";

  const infoContainer = card.appendChild(document.createElement("div"));
  infoContainer.id = "dd-info-container";

  const info = infoContainer.appendChild(document.createElement("span"));
  info.id = "dd-info";
  info.textContent = "Network Information:";

  const infoList = infoContainer.appendChild(document.createElement("dl"));
  infoList.id = "dd-info-list";

  const hostnameLabel = infoList.appendChild(document.createElement("dt"));
  hostnameLabel.id = "dd-hostname-label";
  hostnameLabel.textContent = "Hostname:";
  const hostname = infoList.appendChild(document.createElement("dd"));
  hostname.id = "dd-hostname";

  const ipLabel = infoList.appendChild(document.createElement("dt"));
  ipLabel.id = "dd-ip-label";
  ipLabel.textContent = "IP Address:";
  const ip = infoList.appendChild(document.createElement("dd"));
  ip.id = "dd-ip";

  const macLabel = infoList.appendChild(document.createElement("dt"));
  macLabel.id = "dd-mac-label";
  macLabel.textContent = "MAC Address:";
  const mac = infoList.appendChild(document.createElement("dd"));
  mac.id = "dd-mac";

  const idLabel = infoList.appendChild(document.createElement("dt"));
  idLabel.id = "dd-id-label";
  idLabel.textContent = "Device ID:";
  const id = infoList.appendChild(document.createElement("dd"));
  id.id = "dd-id";

  const deviceCancelButton = card.appendChild(document.createElement("button"));
  deviceCancelButton.addEventListener("click", (event: PointerEvent) => {
    card.close();
  });
  deviceCancelButton.id = "dd-cancel-btn";

  return { card, title, hostname, ip, mac, id, deviceCancelButton };
}

export function showDeviceDetails(device: Device): void {
  elements.title.textContent = device.hostname;
  elements.hostname.textContent = device.hostname;
  elements.ip.textContent = device.ip;
  elements.mac.textContent = device.mac;
  elements.id.textContent = device.id;
  elements.deviceCancelButton.textContent = "X";
  elements.card.showModal();
}

export function isDeviceDialogOpen(): boolean {
  return elements.card.open;
}
