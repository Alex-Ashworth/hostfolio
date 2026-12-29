import type { Device } from "./models/device.js";
import { requireElement } from "./utils/dom.js";
import { DEVICE_STORAGE_KEY, saveStorage } from "./utils/storage.js";
import { loadInventory } from "./inventory.js";
import {
  isDuplicate,
  isValidHostname,
  isValidIP,
  isValidMAC,
} from "./utils/validators.js";
import { importDevices, exportDevices } from "./utils/json.js";
import { showDeviceDetails } from "./components/deviceDetails.js";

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

const exportButton = requireElement<HTMLButtonElement>("#export-btn");

const importForm = requireElement<HTMLFormElement>("#import-form");
const importButton = requireElement<HTMLButtonElement>("#import-btn");
const importDialog = requireElement<HTMLDialogElement>("#import");
const importCancelButton = requireElement<HTMLButtonElement>(
  "#import .cancel-btn",
);

const fileInput = requireElement<HTMLInputElement>("#file-input");
let pendingImport: Device[] | null = null;
const errorOutput = requireElement<HTMLSpanElement>("#import-error");

let devices = loadInventory();
// Device functions
function addDevice(): boolean {
  const hostname = requireElement<HTMLInputElement>("#add-form #hostname");
  const ip = requireElement<HTMLInputElement>("#add-form #ip");
  const mac = requireElement<HTMLInputElement>("#add-form #mac");
  const normalizedMac = mac.value.trim().toUpperCase();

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

  if (isDuplicate(devices, "ip", ip.value.trim())) {
    ip.setCustomValidity("Duplicate IP Address not allowed");
    ip.reportValidity();
    return false;
  }

  if (!isValidMAC(normalizedMac)) {
    mac.setCustomValidity("Invalid MAC Address");
    mac.reportValidity();
    return false;
  }

  const id = crypto.randomUUID();
  devices.push({
    hostname: hostname.value.trim(),
    ip: ip.value.trim(),
    mac: normalizedMac,
    id: id,
  });
  saveStorage(DEVICE_STORAGE_KEY, devices);
  return true;
}

function editDevice(device: Device) {
  editForm.dataset.id = device.id;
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
    const deviceHeading = card.appendChild(document.createElement("h3"));
    const deviceButton = deviceHeading.appendChild(
      document.createElement("button"),
    );
    deviceButton.classList.add("details-btn");
    deviceButton.textContent = device.hostname;
    card.appendChild(document.createElement("p")).textContent = device.ip;
    card.appendChild(document.createElement("p")).textContent = device.mac;
    const buttonContainer = card.appendChild(document.createElement("div"));
    buttonContainer.classList.add("buttons");
    buttonContainer.appendChild(
      Object.assign(document.createElement("button"), {
        textContent: "Edit Device",
        type: "button",
        className: "edit-btn",
      }),
    );
    buttonContainer.appendChild(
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
  saveStorage(DEVICE_STORAGE_KEY, devices);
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
  const normalizedMac = mac.value.trim().toUpperCase();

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

  if (isDuplicate(devices, "ip", ip.value.trim(), selectedId)) {
    ip.setCustomValidity("Duplicate IP Address not allowed");
    ip.reportValidity();
    return false;
  }

  if (!isValidMAC(normalizedMac)) {
    mac.setCustomValidity("Invalid MAC Address");
    mac.reportValidity();
    return;
  }

  device.hostname = hostname.value.trim();
  device.ip = ip.value.trim();
  device.mac = normalizedMac;
  saveStorage(DEVICE_STORAGE_KEY, devices);
  editDialog.close();
  renderDevices(devices);
}

// Runtime
function init(): void {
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

  exportButton.addEventListener("click", () => {
    exportDevices(devices);
  });

  importButton.addEventListener("click", () => {
    errorOutput.textContent = "";
    fileInput.click();
  });

  importForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    if (pendingImport === null) {
      return;
    }
    devices = pendingImport;
    saveStorage(DEVICE_STORAGE_KEY, devices);
    renderDevices(devices);
    importDialog.close();
  });

  importDialog.addEventListener("close", () => {
    fileInput.value = "";
    pendingImport = null;
  });

  importCancelButton.addEventListener("click", () => {
    importDialog.close();
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (file === undefined) {
      return;
    }
    try {
      pendingImport = await importDevices(file);
      const currentCount = requireElement("#current-count");
      currentCount.textContent = String(devices.length);
      const importCount = requireElement("#import-count");
      importCount.textContent = String(pendingImport.length);
      importDialog.showModal();
    } catch (error) {
      if (error instanceof Error) {
        errorOutput.textContent = error.message;
      }
      fileInput.value = "";
      pendingImport = null;
    }
  });

  grid.addEventListener("click", (event: PointerEvent) => {
    if (
      !(event.target instanceof HTMLButtonElement) ||
      !event.target.matches(".delete-btn, .edit-btn, .details-btn")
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
      throw new Error("Selected device could not be located in the inventory");
    }

    const device = devices.find((device) => device.id === selectedId);
    if (device === undefined) {
      throw new Error("Selected device could not be located in the inventory");
    }

    if (event.target.matches(".delete-btn")) {
      renderDeleteForm(device);
    }
    if (event.target.matches(".edit-btn")) {
      editDevice(device);
    }
    if (event.target.matches(".details-btn")) {
      showDeviceDetails(device);
    }
  });
}

function main() {
  init();
}
main();
