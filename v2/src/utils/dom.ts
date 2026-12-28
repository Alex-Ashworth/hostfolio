export function requireElement<T extends Element>(selector: string): T {
  const query = document.querySelector<T>(selector);
  if (query === null) {
    throw new Error("Could not locate required element");
  }
  return query;
}
