import { loadStorage } from "./utils/storage.js";

// Return an empty array instead of null if no devices
function main() {
  const devices = loadStorage("devices") ?? [];
  document.querySelector("#counter").textContent = devices.length;
}

main();
