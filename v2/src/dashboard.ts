import type { Device } from "./models/device.js";
import { requireElement } from "./utils/dom.js";
import { loadInventory } from "./inventory.js";
import {
  isDeviceDialogOpen,
  showDeviceDetails,
} from "./components/deviceDetails.js";

const devices = loadInventory();
const searchInput = requireElement<HTMLInputElement>("#search-input");
const searchOutput = requireElement<HTMLUListElement>("#search-output");
const searchBox = requireElement<HTMLDivElement>(".search-container");
const counter = requireElement<HTMLParagraphElement>("#counter");

function clearSearch(): void {
  if (!(searchInput instanceof HTMLInputElement)) {
    return;
  }
  searchInput.value = searchInput.defaultValue;
  searchOutput.replaceChildren();
}

function handleOutsideClick(event: PointerEvent): void {
  if (!(event.target instanceof HTMLElement)) {
    return;
  }
  if (event.target.closest("#device-dialog")) {
    return;
  }
  if (!searchBox.contains(event.target)) {
    clearSearch();
  }
}

function handleSearch(event: Event): void {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }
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

function renderSearch(results: Device[]): void {
  searchOutput.replaceChildren();
  if (results.length === 0) {
    const card = searchOutput.appendChild(document.createElement("li"));
    card.classList.add("null-search-result");
    card.appendChild(document.createElement("h5")).textContent =
      "No matching devices found";
    return;
  }
  results.forEach((result: Device): void => {
    const card = searchOutput.appendChild(document.createElement("li"));
    card.classList.add("search-result");
    card.appendChild(document.createElement("h4")).textContent =
      result.hostname;
    card.appendChild(document.createElement("h6")).textContent = result.ip;
    card.addEventListener("click", (): void => {
      showDeviceDetails(result);
    });
  });
}

function main(): void {
  counter.textContent = String(devices.length);
  document.addEventListener("click", handleOutsideClick);
  document.addEventListener("keydown", (event: KeyboardEvent): void => {
    if (event.key === "Escape" && isDeviceDialogOpen()) {
      return;
    }
    if (event.key === "Escape") {
      clearSearch();
    }
  });
  searchInput.addEventListener("input", handleSearch);
}

main();
