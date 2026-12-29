import test from "node:test";
import assert from "node:assert/strict";
import {
  isValidHostname,
  isValidIP,
  isValidMAC,
  isValidID,
} from "../dist/utils/validators.js";

test("A hostname can contain a hyphen", () => {
  const result = isValidHostname("edge-router");
  assert.equal(result, true);
});

test("A hostname cannot contain spaces", () => {
  const result = isValidHostname("edge router");
  assert.equal(result, false);
});

test("An IPv4 octet can be 255", () => {
  const result = isValidIP("192.0.2.255");
  assert.equal(result, true);
});

test("An IPv4 octet cannot be 256", () => {
  const result = isValidIP("192.0.2.256");
  assert.equal(result, false);
});

test("A MAC address can contain mixed-case hexadecimal digits", () => {
  const result = isValidMAC("02:10:00:00:aB:01");
  assert.equal(result, true);
});

test("A MAC address cannot contain non-hexadecimal digits", () => {
  const result = isValidMAC("02:10:00:00:ZZ:01");
  assert.equal(result, false);
});

test("A version 4 UUID is a valid device ID", () => {
  const result = isValidID("550e8400-e29b-41d4-a716-446655440000");
  assert.equal(result, true);
});

test("A version 3 UUID is not a valid device ID", () => {
  const result = isValidID("550e8400-e29b-31d4-a716-446655440000");
  assert.equal(result, false);
});
