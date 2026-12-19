import { saveStorage, storageKeyExists } from "./utils/storage.js";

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

const addForm = document.querySelector("#add.device-form");
const addDialog = document.querySelector("#add.device-prompt");
const cancelButton = document.querySelector("#add.cancel-btn");
const submitButton = document.querySelector("#add.submit-btn");

const editForm = document.querySelector("#edit.device-form");
const editDialog = document.querySelector("#edit.device-prompt");
const editSubmitButton = document.querySelector("#edit.submit-btn");

// Push new device onto array
function addDevice() {
  const hostname = document.querySelector("#hostname").value;
  const ip = document.querySelector("#ip").value;
  const mac = document.querySelector("#mac").value;
  const id = crypto.randomUUID();
  devices.push({ hostname: hostname, ip: ip, mac: mac, id: id });
  saveStorage("devices", devices);
}

function editDevice() {}

function renderDevices(devices) {
  grid.replaceChildren();
  devices.forEach((device) => {
    const card = grid.appendChild(document.createElement("article"));
    card.classList.add("device-card");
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
  });
}

function init() {
  if (storageKeyExists("devices")) {
    devices = JSON.parse(localStorage.getItem("devices"));
  }
  renderDevices(devices);
  saveStorage("devices", devices);
}

// Event listeners in main
function main() {
  init();

  if (submitButton) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      addDevice();
      dialog.close();
      form.reset();
      renderDevices(devices);
    });
  }

  if (addButton) {
    addButton.addEventListener("click", function (event) {
      event.preventDefault();
      dialog.showModal();
    });
  }

  // if (editButton) {
  //   editButton.addEventListener("click", function (event) {
  //     event.preventDefault();
  //     editDialog.showModal();
  //   });
  // }

  if (cancelButton) {
    cancelButton.addEventListener("click", function (event) {
      event.preventDefault();
      dialog.close();
      form.reset();
    });
  }

  grid.addEventListener("click", (event) => {
    if (event.target.matches(".edit-btn")) {
      event.preventDefault();
      editDialog.showModal();

    }
  }
}

main();
