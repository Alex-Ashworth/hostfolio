import type { Device } from "./models/device.js";
import type { NewDevice } from "./models/device.js";
import { requireElement } from "./utils/dom.js";
import { loadStorage, saveStorage } from "./utils/storage.js";
import {
  isDeviceArray,
  isValidHostname,
  isValidIP,
  isValidMAC,
} from "./utils/validators.js";

const grid = requireElement<HTMLDivElement>(".grid");
const addButton = requireElement<HTMLButtonElement>("#add-btn");
const addForm = requireElement<HTMLFormElement>("#add-form");
const addDialog = requireElement<HTMLDialogElement>("#add");
const addCancelButton = requireElement<HTMLButtonElement>(
  "#add-form .cancel-btn",
);

const deleteForm = requireElement<HTMLFormElement>("#delete-form");
const deleteDialog = requireElement<HTMLDialogElement>("#delete");
const deleteCancelButton = requireElement<HTMLButtonElement>(
  "#delete .cancel-btn",
);

const editForm = requireElement<HTMLFormElement>("#edit-form");
const editDialog = requireElement<HTMLDialogElement>("#edit");
const editCancelButton = requireElement<HTMLButtonElement>("#edit .cancel-btn");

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
  const hostname = requireElement<HTMLInputElement>("#add-form #hostname");
  const ip = requireElement<HTMLInputElement>("#add-form #ip");
  const mac = requireElement<HTMLInputElement>("#add-form #mac");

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

function deleteDevice(selectedId: Device["id"]) {
  const device = devices.find((device: Device) => device.id === selectedId);
  if (device === undefined) {
    return;
  }
  renderDeleteForm(device);
}

function editDevice(selectedId: Device["id"]) {
  const device = devices.find((device) => device.id === selectedId);
  if (device === undefined) {
    return;
  }
  editForm.dataset.id = selectedId;
  editForm.hostname.value = device.hostname;
  editForm.ip.value = device.ip;
  editForm.mac.value = device.mac;
  editDialog.showModal();
}

// Render functions
function renderDeleteForm(device: Device) {
  deleteForm.dataset.id = device.id;
  const selectedDevice = requireElement<HTMLHeadingElement>("#delete h4");
  selectedDevice.textContent = device.hostname;
  deleteDialog.showModal();
}

function renderDevices(devices: Device[]): void {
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
function handleAddSubmit(event: SubmitEvent): void {
  event.preventDefault();
  if (!addDevice()) {
    return;
  }
  addDialog.close();
  renderDevices(devices);
}

function handleValidationReset(event: Event) {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }
  event.target.setCustomValidity("");
}

function handleFormReset(event: Event) {
  if (!(event.target instanceof HTMLFormElement)) {
    return;
  }
  event.target.querySelectorAll("input").forEach((input) => {
    input.setCustomValidity("");
  });
}

function handleDeleteSubmit(event: SubmitEvent) {
  event.preventDefault();
  const selectedId = deleteForm.dataset.id;
  devices = devices.filter((device) => device.id !== selectedId);
  saveStorage("devices", devices);
  deleteDialog.close();
  renderDevices(devices);
}

function handleEditSubmit(event: SubmitEvent) {
  event.preventDefault();
  const selectedId = editForm.dataset.id;
  const device = devices.find((device) => device.id === selectedId);
  const hostname = requireElement<HTMLInputElement>(
    "#edit-form #edit-hostname",
  );
  const ip = requireElement<HTMLInputElement>("#edit-form #edit-ip");
  const mac = requireElement<HTMLInputElement>("#edit-form #edit-mac");
  if (device === undefined) {
    return;
  }

  if (!isValidHostname(hostname.value.trim())) {
    hostname.setCustomValidity("Invalid hostname");
    hostname.reportValidity();
    return;
  }

  if (!isValidIP(ip.value.trim())) {
    ip.setCustomValidity("Invalid IP Address");
    ip.reportValidity();
    return;
  }

  if (!isValidMAC(mac.value.trim())) {
    mac.setCustomValidity("Invalid MAC Address");
    mac.reportValidity();
    return;
  }

  if (
    devices.some(
      (device) => device.id !== selectedId && ip.value.trim() === device.ip,
    )
  ) {
    ip.setCustomValidity("Duplicate IP Address not allowed");
    ip.reportValidity();
    return false;
  }

  device.hostname = hostname.value.trim();
  device.ip = ip.value.trim();
  device.mac = mac.value.trim();
  saveStorage("devices", devices);
  editDialog.close();
  renderDevices(devices);
}

// Runtime
function init(): void {
  const storedDevices = loadStorage("devices");
  if (isDeviceArray(storedDevices)) {
    devices = storedDevices;
  }
  renderDevices(devices);
  saveStorage("devices", devices);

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

  deleteForm.addEventListener("submit", handleDeleteSubmit);

  deleteCancelButton.addEventListener("click", () => {
    deleteDialog.close();
  });

  deleteDialog.addEventListener("close", () => {
    deleteForm.reset();
  });

  editForm.addEventListener("submit", handleEditSubmit);
  editForm.addEventListener("input", handleValidationReset);
  editForm.addEventListener("reset", handleFormReset);

  editCancelButton.addEventListener("click", () => {
    editDialog.close();
  });

  editDialog.addEventListener("close", () => {
    editForm.reset();
  });

  grid.addEventListener("click", (event: PointerEvent) => {
    if (
      !(event.target instanceof HTMLButtonElement) ||
      !event.target.matches(".delete-btn, .edit-btn")
    ) {
      return;
    }
    event.preventDefault();
    const selectedCard = event.target.closest(".device-card");
    if (!(selectedCard instanceof HTMLElement)) {
      return;
    }
    const selectedId = selectedCard.dataset.id;
    if (selectedId === undefined) {
      return;
    }
    if (event.target.matches(".delete-btn")) {
      deleteDevice(selectedId);
    }
    if (event.target.matches(".edit-btn")) {
      editDevice(selectedId);
    }
  });
}

function main() {
  init();
}
main();
