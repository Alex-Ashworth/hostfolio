import type { Device } from "./models/device.js";
import type { NewDevice } from "./models/device.js";
import { loadStorage, saveStorage } from "./utils/storage.js";
import {
  isDeviceArray,
  isValidHostname,
  isValidIP,
  isValidMAC,
} from "./utils/validators.js";

const grid = document.querySelector(".grid");
const addButton = document.querySelector<HTMLButtonElement>("#add-btn");

const addForm = document.querySelector<HTMLFormElement>("#add-form");
const addDialog = document.querySelector<HTMLDialogElement>("#add");
// const addCancelButton = addForm.querySelector<HTMLButtonElement>(".cancel-btn");

const deleteForm = document.querySelector<HTMLFormElement>("#delete-form");
const deleteDialog = document.querySelector<HTMLDialogElement>("#delete");
// const deleteCancelButton = deleteForm.querySelector<HTMLButtonElement>(".cancel-btn");

const editForm = document.querySelector<HTMLFormElement>("#edit-form");
const editDialog = document.querySelector<HTMLDialogElement>("#edit");
// const editCancelButton = editForm.querySelector<HTMLButtonElement>(".cancel-btn");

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

let devices: Device[] = defaultDevices.map((device) => ({
  ...device,
  id: crypto.randomUUID(),
}));

// Device functions
function addDevice(): boolean {
  if (addForm === null) {
    return false;
  }
  const hostname = addForm.querySelector<HTMLInputElement>("#hostname");
  const ip = addForm.querySelector<HTMLInputElement>("#ip");
  const mac = addForm.querySelector<HTMLInputElement>("#mac");

  if (hostname === null || ip === null || mac === null) {
    return false;
  }

  if (!isValidHostname(hostname.value.trim())) {
    hostname.setCustomValidity("Invalid hostname");
    hostname.reportValidity();
    return false;
  }

  if (!isValidIP(ip.value.trim())) {
    ip.setCustomValidity("Invalid IP Address");
    ip.reportValidity();
    return false;
  }

  if (!isValidMAC(mac.value.trim())) {
    mac.setCustomValidity("Invalid MAC Address");
    mac.reportValidity();
    return false;
  }

  if (devices.some((device) => device.ip === ip.value.trim())) {
    ip.setCustomValidity("Duplicate IP Address not allowed");
    ip.reportValidity();
    return false;
  }

  const id = crypto.randomUUID();
  devices.push({
    hostname: hostname.value.trim(),
    ip: ip.value.trim(),
    mac: mac.value.trim(),
    id: id,
  });
  saveStorage("devices", devices);
  return true;
}

function renderDevices(devices: Device[]): void {
  if (grid === null) {
    return;
  }
  grid.replaceChildren();
  devices.forEach((device) => {
    const card = grid.appendChild(document.createElement("article"));
    card.classList.add("device-card");
    card.dataset.id = device.id;
    card.appendChild(document.createElement("h3")).textContent =
      device.hostname;
    card.appendChild(document.createElement("p")).textContent = device.ip;
    card.appendChild(document.createElement("p")).textContent = device.mac;
    card.appendChild(
      Object.assign(document.createElement("button"), {
        textContent: "Edit Device",
        type: "button",
        className: "edit-btn",
      }),
    );
    card.appendChild(
      Object.assign(document.createElement("button"), {
        textContent: "Delete Device",
        type: "button",
        className: "delete-btn",
      }),
    );
  });
}

// Event handlers
function handleAddSubmit(event: any): void {
  event.preventDefault();
  if (!addDevice()) {
    return;
  }
  addDialog.close();
  renderDevices(devices);
}

// Runtime
function init(): void {
  const storedDevices = loadStorage("devices");
  if (isDeviceArray(storedDevices)) {
    devices = storedDevices;
  }
  renderDevices(devices);

  addForm.addEventListener("submit", handleAddSubmit);
  addForm.addEventListener("input", handleValidationReset);
  addForm.addEventListener("reset", handleFormReset);

  addButton.addEventListener("click", () => {
    addDialog.showModal();
  });

  addCancelButton.addEventListener("click", () => {
    addDialog.close();
  });

  addDialog.addEventListener("close", () => {
    addForm.reset();
  });
}

function main() {
  init();
}
main();
