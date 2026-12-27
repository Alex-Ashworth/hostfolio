export function requireElement<T extends Element>(element: T): T {
  const query = document.querySelector(element);
  if (query === null) {
    throw new Error("Could not locate required element");
  }
  return query;
}
