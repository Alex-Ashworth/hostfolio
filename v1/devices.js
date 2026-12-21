import { loadStorage, saveStorage, storageKeyExists } from "./utils/storage.js";
import { isValidIP, isValidMAC } from "./utils/validators.js";

let devices = [
  {
    hostname: "omarchy",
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

// Push new device onto array
function addDevice() {
  const hostname = addForm.elements.hostname.value;
  const ip = addForm.elements.ip.value;
  const mac = addForm.elements.mac.value;
  if (!isValidIP(ip)) {
    addForm.elements.ip.setCustomValidity("Invalid IP Address");
    addForm.elements.ip.reportValidity();
    return;
  }
  if (!isValidMAC(mac)) {
    addForm.elements.mac.setCustomValidity("Invalid MAC Address");
    addForm.elements.mac.reportValidity();
    return;
  }
  const id = crypto.randomUUID();
  devices.push({ hostname: hostname, ip: ip, mac: mac, id: id });
  saveStorage("devices", devices);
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

function renderDeleteForm(device) {
  deleteForm.dataset.id = device.id;
  deleteDialog.querySelector("h4").textContent = device.hostname;
  deleteDialog.showModal();
}

// Render device cards from array data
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

// Event listeners
function main() {
  init();

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addDevice();
    addDialog.close();
    addForm.reset();
    renderDevices(devices);
  });

  addButton.addEventListener("click", () => {
    addDialog.showModal();
  });

  addCancelButton.addEventListener("click", () => {
    addDialog.close();
    addForm.reset();
  });

  deleteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedId = deleteForm.dataset.id;
    console.log(devices);
    devices = devices.filter((device) => device.id !== selectedId);
    saveStorage("devices", devices);
    deleteDialog.close();
    deleteForm.reset();
    console.log(devices);
    renderDevices(devices);
  });

  deleteCancelButton.addEventListener("click", () => {
    deleteDialog.close();
    deleteForm.reset();
  });

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedId = editForm.dataset.id;
    const device = devices.find((device) => device.id === selectedId);

    if (!isValidIP(device.ip)) {
      editForm.elements.ip.setCustomValidity("Invalid IP Address");
      editForm.elements.ip.reportValidity();
      return;
    } else {
      editForm.elements.ip.setCustomValidity("");
    }

    if (!isValidMAC(device.mac)) {
      editForm.elements.mac.value.setCustomValidity("Invalid MAC Address");
      editForm.elements.mac.reportValidity();
      return;
    } else {
      editForm.elements.mac.setCustomValidity("");
    }

    device.hostname = editForm.hostname.value;
    device.ip = editForm.ip.value;
    device.mac = editForm.mac.value;
    saveStorage("devices", devices);
    editDialog.close();
    editForm.reset();
    renderDevices(devices);
  });

  editCancelButton.addEventListener("click", () => {
    editDialog.close();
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
