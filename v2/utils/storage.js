export function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function storageKeyExists(key) {
  return localStorage.getItem(key) !== null;
}

export function loadStorage(key) {
  const value = localStorage.getItem(key);
  return JSON.parse(value);
}
