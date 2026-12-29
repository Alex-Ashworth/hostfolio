import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { importDevices } from "../dist/utils/json.js";

// Give the importer the same kind of File it receives from the browser.
async function loadFixture(filename) {
  const path = new URL(`./import/${filename}`, import.meta.url);
  const contents = await readFile(path);
  return new File([contents], filename, { type: "application/json" });
}

test("Import restores all 32 devices from the sample export", async () => {
  const file = await loadFixture("valid-import.json");
  const devices = await importDevices(file);

  assert.equal(devices.length, 32);
  assert.equal(devices[0].hostname, "edge-router");
  assert.equal(devices[31].hostname, "scanner-film");
});

test("An empty array is a valid inventory", async () => {
  const file = await loadFixture("empty-array.json");
  const devices = await importDevices(file);

  assert.deepEqual(devices, []);
});

test("Import rejects malformed JSON", async () => {
  const file = await loadFixture("malformed.json");
  await assert.rejects(importDevices(file), SyntaxError);
});

test("Import rejects a single device outside an array", async () => {
  const file = await loadFixture("not-an-array.json");
  await assert.rejects(importDevices(file), /Could not validate JSON/);
});

test("Import rejects a device missing its MAC address", async () => {
  const file = await loadFixture("missing-mac.json");
  await assert.rejects(importDevices(file), /Could not validate JSON/);
});

test("One non-string IP rejects the entire inventory", async () => {
  const file = await loadFixture("mixed-invalid-ip-type.json");
  await assert.rejects(importDevices(file), /Could not validate JSON/);
});

test("Import rejects invalid hostnames", async () => {
  const file = await loadFixture("invalid-hostname.json");
  await assert.rejects(importDevices(file), /Invalid device data/);
});

test("Import rejects invalid device IDs", async () => {
  const file = await loadFixture("invalid-uuid.json");
  await assert.rejects(importDevices(file), /Invalid device data/);
});

test("Import rejects two devices with the same IP address", async () => {
  const file = await loadFixture("duplicate-ip.json");
  await assert.rejects(importDevices(file), /Duplicate IP addresses/);
});

test("Import rejects duplicate UUIDs even when their case differs", async () => {
  const file = await loadFixture("duplicate-uuid.json");
  await assert.rejects(importDevices(file), /Duplicate device ID/);
});
