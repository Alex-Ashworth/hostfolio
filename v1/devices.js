import { loadStorage, saveStorage, storageKeyExists } from "./utils/storage.js";
import { isValidHostname, isValidIP, isValidMAC } from "./utils/validators.js";

let devices = [
  {
    hostname: "Omarchy",
    ip: "192.168.1.89",
    mac: "a8:a1:59:25:e5:1f",
    id: crypto.randomUUID(),
  },
  {
    hostname: "m920",
    ip: "192.168.1.206",
    mac: "98:fa:9b:29:b0:5c",
    id: crypto.randomUUID(),
  },
  {
    hostname: "zero2",
    ip: "192.168.1.133",
    mac: "2c:cf:67:f6:65:8c",
    id: crypto.randomUUID(),
  },
];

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
    addForm.elements.hostname.setCustomValidity("Hostname can't be empty");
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
    editForm.elements.hostname.setCustomValidity("Hostname can't be empty");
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
