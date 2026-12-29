export const DEVICE_STORAGE_KEY: string = "v2-devices";

export function saveStorage(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function storageKeyExists(key: string): boolean {
  return localStorage.getItem(key) !== null;
}

export function loadStorage(key: string): unknown {
  const value = localStorage.getItem(key);
  if (value === null) {
    return null;
  }
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error(error);
    return null;
  }
}
