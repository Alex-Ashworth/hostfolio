import { loadStorage, saveStorage, storageKeyExists } from "./utils/storage.js";
import { isValidHostname, isValidIP, isValidMAC } from "./utils/validators.js";

let devices = [
  { hostname: "edge-router", ip: "192.0.2.1", mac: "02:10:00:00:00:01" },
  { hostname: "core-switch", ip: "192.0.2.2", mac: "02:10:00:00:00:02" },
  { hostname: "switch-east", ip: "192.0.2.3", mac: "02:10:00:00:00:03" },
  { hostname: "switch-west", ip: "192.0.2.4", mac: "02:10:00:00:00:04" },
  { hostname: "ap-lobby", ip: "192.0.2.5", mac: "02:10:00:00:00:05" },
  { hostname: "ap-gallery", ip: "192.0.2.6", mac: "02:10:00:00:00:06" },
  { hostname: "ap-studio", ip: "192.0.2.7", mac: "02:10:00:00:00:07" },
  { hostname: "ap-courtyard", ip: "192.0.2.8", mac: "02:10:00:00:00:08" },

  { hostname: "dns-primary", ip: "198.51.100.10", mac: "02:20:00:00:00:0a" },
  { hostname: "dns-secondary", ip: "198.51.100.11", mac: "02:20:00:00:00:0b" },
  { hostname: "fileserver", ip: "198.51.100.12", mac: "02:20:00:00:00:0c" },
  { hostname: "backup-vault", ip: "198.51.100.13", mac: "02:20:00:00:00:0d" },
  { hostname: "vm-catalog", ip: "198.51.100.14", mac: "02:20:00:00:00:0e" },
  { hostname: "vm-tickets", ip: "198.51.100.15", mac: "02:20:00:00:00:0f" },
  { hostname: "vm-web", ip: "198.51.100.16", mac: "02:20:00:00:00:10" },
  { hostname: "vm-monitor", ip: "198.51.100.17", mac: "02:20:00:00:00:11" },

  { hostname: "kiosk-lobby", ip: "203.0.113.20", mac: "02:30:00:00:00:14" },
  { hostname: "kiosk-east", ip: "203.0.113.21", mac: "02:30:00:00:00:15" },
  { hostname: "kiosk-west", ip: "203.0.113.22", mac: "02:30:00:00:00:16" },
  { hostname: "kiosk-cafe", ip: "203.0.113.23", mac: "02:30:00:00:00:17" },
  { hostname: "display-foyer", ip: "203.0.113.24", mac: "02:30:00:00:00:18" },
  { hostname: "display-hall", ip: "203.0.113.25", mac: "02:30:00:00:00:19" },
  { hostname: "projector-01", ip: "203.0.113.26", mac: "02:30:00:00:00:1a" },
  { hostname: "projector-02", ip: "203.0.113.27", mac: "02:30:00:00:00:1b" },

  { hostname: "desk-reception", ip: "203.0.113.30", mac: "02:40:00:00:00:1e" },
  { hostname: "desk-curator", ip: "203.0.113.31", mac: "02:40:00:00:00:1f" },
  { hostname: "desk-archives", ip: "203.0.113.32", mac: "02:40:00:00:00:20" },
  { hostname: "desk-studio", ip: "203.0.113.33", mac: "02:40:00:00:00:21" },
  { hostname: "printer-office", ip: "203.0.113.34", mac: "02:40:00:00:00:22" },
  { hostname: "printer-labels", ip: "203.0.113.35", mac: "02:40:00:00:00:23" },
  { hostname: "scanner-photo", ip: "203.0.113.36", mac: "02:40:00:00:00:24" },
  { hostname: "scanner-film", ip: "203.0.113.37", mac: "02:40:00:00:00:25" },
].map((device) => ({ ...device, id: crypto.randomUUID() }));

const grid = document.querySelector(".grid");
const addButton = document.querySelector("#add-btn");

const addForm = document.querySelector("#add-form");
const addDialog = document.querySelector("#add");
const addCancelButton = addForm.querySelector(".cancel-btn");

const deleteForm = document.querySelector("#delete-form");
const deleteDialog = document.querySelector("#delete");
const deleteCancelButton = deleteForm.querySelector(".cancel-btn");

const editForm = document.querySelector("#edit-form");
const editDialog = document.querySelector("#edit");
const editCancelButton = editForm.querySelector(".cancel-btn");

// Device functions
function addDevice() {
  const hostname = addForm.elements.hostname.value.trim();
  const ip = addForm.elements.ip.value.trim();
  const mac = addForm.elements.mac.value.trim();

  if (!isValidHostname(hostname)) {
    addForm.elements.hostname.setCustomValidity("Invalid hostname");
    addForm.elements.hostname.reportValidity();
    return false;
  }

  if (!isValidIP(ip)) {
    addForm.elements.ip.setCustomValidity("Invalid IP Address");
    addForm.elements.ip.reportValidity();
    return false;
  }

  if (!isValidMAC(mac)) {
    addForm.elements.mac.setCustomValidity("Invalid MAC Address");
    addForm.elements.mac.reportValidity();
    return false;
  }

  if (devices.some((device) => device.ip === ip)) {
    addForm.elements.ip.setCustomValidity("Duplicate IP Address not allowed");
    addForm.elements.ip.reportValidity();
    return false;
  }

  const id = crypto.randomUUID();
  devices.push({
    hostname: hostname,
    ip: ip,
    mac: mac,
    id: id,
  });
  saveStorage("devices", devices);
  return true;
}

function editDevice(selectedId) {
  const device = devices.find((device) => device.id === selectedId);
  editForm.dataset.id = selectedId;
  editForm.hostname.value = device.hostname;
  editForm.ip.value = device.ip;
  editForm.mac.value = device.mac;
  editDialog.showModal();
}

function deleteDevice(selectedId) {
  const device = devices.find((device) => device.id === selectedId);
  renderDeleteForm(device);
}

// Render functions
function renderDeleteForm(device) {
  deleteForm.dataset.id = device.id;
  deleteDialog.querySelector("h4").textContent = device.hostname;
  deleteDialog.showModal();
}

function renderDevices(devices) {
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

function init() {
  if (storageKeyExists("devices")) {
    devices = loadStorage("devices");
  }
  renderDevices(devices);
  saveStorage("devices", devices);
}

// Event handlers
function handleAddSubmit(event) {
  event.preventDefault();
  if (!addDevice()) {
    return;
  }
  addDialog.close();
  renderDevices(devices);
}

function handleDeleteSubmit(event) {
  event.preventDefault();
  const selectedId = deleteForm.dataset.id;
  devices = devices.filter((device) => device.id !== selectedId);
  saveStorage("devices", devices);
  deleteDialog.close();
  renderDevices(devices);
}

function handleEditSubmit(event) {
  event.preventDefault();
  const selectedId = editForm.dataset.id;
  const device = devices.find((device) => device.id === selectedId);

  if (!isValidHostname(editForm.hostname.value)) {
    editForm.elements.hostname.setCustomValidity("Invalid hostname");
    editForm.elements.hostname.reportValidity();
    return;
  }

  if (!isValidIP(editForm.ip.value)) {
    editForm.elements.ip.setCustomValidity("Invalid IP Address");
    editForm.elements.ip.reportValidity();
    return;
  }

  if (!isValidMAC(editForm.mac.value)) {
    editForm.elements.mac.setCustomValidity("Invalid MAC Address");
    editForm.elements.mac.reportValidity();
    return;
  }

  if (
    devices.some(
      (device) => device.id !== selectedId && editForm.ip.value === device.ip,
    )
  ) {
    editForm.elements.ip.setCustomValidity("Duplicate IP Address not allowed");
    editForm.elements.ip.reportValidity();
    return false;
  }

  device.hostname = editForm.hostname.value.trim();
  device.ip = editForm.ip.value.trim();
  device.mac = editForm.mac.value.trim();
  saveStorage("devices", devices);
  editDialog.close();
  renderDevices(devices);
}

function handleValidationReset(event) {
  event.target.setCustomValidity("");
}

function handleFormReset(event) {
  event.target.querySelectorAll("input").forEach((input) => {
    input.setCustomValidity("");
  });
}

//
function main() {
  init();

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

  grid.addEventListener("click", (event) => {
    if (event.target.matches(".edit-btn")) {
      event.preventDefault();
      const selectedCard = event.target.closest(".device-card");
      const selectedId = selectedCard.dataset.id;
      editDevice(selectedId);
    }
  });

  grid.addEventListener("click", (event) => {
    if (event.target.matches(".delete-btn")) {
      event.preventDefault();
      const selectedCard = event.target.closest(".device-card");
      const selectedId = selectedCard.dataset.id;
      deleteDevice(selectedId);
    }
  });
}

main();
