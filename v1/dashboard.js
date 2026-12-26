import { loadStorage } from "./utils/storage.js";

const devices = loadStorage("devices") ?? [];
const searchInput = document.querySelector("#search-input");
const searchOutput = document.querySelector("#search-output");
const searchBox = document.querySelector(".search-container");

function clearSearch() {
  searchInput.value = searchInput.defaultValue;
  searchOutput.replaceChildren();
}

function handleOutsideClick(event) {
  if (!searchBox.contains(event.target)) {
    clearSearch();
  }
}

function handleSearch(event) {
  const search = event.target.value.trim().toLowerCase();
  if (!search) {
    searchOutput.replaceChildren();
    return;
  }
  const results = devices.filter(
    (device) =>
      device.hostname.toLowerCase().includes(search) ||
      device.ip.includes(search) ||
      device.mac.toLowerCase().includes(search),
  );
  renderSearch(results);
}

function renderSearch(results) {
  searchOutput.replaceChildren();
  if (results.length === 0) {
    const card = searchOutput.appendChild(document.createElement("li"));
    card.classList.add("null-search-result");
    card.appendChild(document.createElement("h5")).textContent =
      "No matching devices found";
    return;
  }
  results.forEach((result) => {
    const card = searchOutput.appendChild(document.createElement("li"));
    card.classList.add("search-result");
    card.appendChild(document.createElement("h4")).textContent =
      result.hostname;
    card.appendChild(document.createElement("h6")).textContent = result.ip;
  });
}
// Return an empty array instead of null if no devices
function main() {
  document.querySelector("#counter").textContent = devices.length;
  document.addEventListener("click", handleOutsideClick);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      clearSearch();
    }
  });
  searchInput.addEventListener("input", handleSearch);
}

main();
