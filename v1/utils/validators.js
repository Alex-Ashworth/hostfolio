export function isValidHostname(hostname) {
  // return hostname.trim() !== "";
  // no spaces, no leading or trailing hyphen, no underscores at all, max 253 char for DNS, 1-63 char per label
  if (hostname.length >= 253) {
    return false;
  }
  const labels = hostname.split(".");
  return labels.every(
    (label) =>
      label !== "" &&
      /^[a-z0-9-]+$/i.test(label) &&
      !label.startsWith("-") &&
      !label.endsWith("-") &&
      !label.includes("_") &&
      !label.includes(" ") &&
      label.length <= 63,
  );
}

export function isValidIP(ip) {
  const octets = ip.split(".");
  return (
    octets.length === 4 &&
    octets.every((octet) =>
      /^(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])$/.test(octet),
    )
  );
}

export function isValidMAC(mac) {
  const octets = mac.split(":");
  return (
    octets.length === 6 && octets.every((octet) => /^[0-9a-f]{2}$/i.test(octet))
  );
}
