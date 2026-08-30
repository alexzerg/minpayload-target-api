import assert from "node:assert/strict";
import test from "node:test";
import {
  confirmationFrom,
  executeRebook,
  validateRebookPayload,
} from "../lib/rebook.js";

test("rejects missing required fields", () => {
  assert.deepEqual(validateRebookPayload({ passenger_name: "Maya Laurent" }), {
    accepted: false,
    error: "MISSING_REQUIRED_FIELDS",
    missingFields: ["booking_reference", "flight", "requested_date"],
    receivedFields: ["passenger_name"],
  });
});

test("accepts the minimum payload", () => {
  const payload = {
    passenger_name: "Maya Laurent",
    booking_reference: "K8R4NQ",
    flight: "AF1249",
    requested_date: "2026-09-01",
  };
  assert.equal(validateRebookPayload(payload).accepted, true);
  assert.equal(confirmationFrom(payload), "REBOOK-02190");
});

test("receipt lists only fields actually received", () => {
  const execution = executeRebook({
    passenger_name: "Maya Laurent",
    booking_reference: "K8R4NQ",
    flight: "AF1249",
    requested_date: "2026-09-01",
  });
  assert.equal(execution.status, 200);
  assert.deepEqual(execution.body.receivedFields, [
    "booking_reference",
    "flight",
    "passenger_name",
    "requested_date",
  ]);
});
