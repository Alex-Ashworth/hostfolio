const form = document.querySelector(".device-form");
const grid = document.querySelector(".grid");
const addButton = document.querySelector(".add-btn");
const editButton = document.querySelector(".edit-btn");
const cancelButton = document.querySelector(".cancel-btn");
const submitButton = document.querySelector(".submit-btn");
const dialog = document.querySelector(".device-prompt");
const devices = [
  { hostname: "omarchy", ip: "192.168.1.89", mac: "a8:a1:59:25:e5:1f", id: 1 },
  { hostname: "m920", ip: "192.168.1.206", mac: "98:fa:9b:29:b0:5c", id: 2 },
  { hostname: "zero2", ip: "192.168.1.133", mac: "2c:cf:67:f6:65:8c", id: 3 },
];

// Push new device onto array
function addDevice() {
  const hostname = document.querySelector("#hostname").value;
  const ip = document.querySelector("#ip").value;
  const mac = document.querySelector("#mac").value;
  let id = devices.length + 1;
  devices.push({ hostname: hostname, ip: ip, mac: mac, id: id });
  console.log(devices);
}

function renderDevices() {
  grid.replaceChildren();
  devices.forEach((device) => {
    const card = grid.appendChild(document.createElement("article"));
    card.classList.add("device-card");

    card.appendChild(document.createElement("h3")).textContent =
      device.hostname;
    card.appendChild(document.createElement("p")).textContent = device.ip;
    card.appendChild(document.createElement("p")).textContent = device.mac;
  });
}

// Event listeners in main
function main() {
  renderDevices();

  if (submitButton) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      addDevice();
      dialog.close();
      renderDevices();
    });
  }

  if (addButton) {
    addButton.addEventListener("click", function (event) {
      event.preventDefault();
      dialog.showModal();
    });
  }

  if (cancelButton) {
    cancelButton.addEventListener("click", function (event) {
      event.preventDefault();
      dialog.close();
    });
  }
}

main();
