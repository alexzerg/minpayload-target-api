export const REQUIRED_FIELDS = [
  "passenger_name",
  "booking_reference",
  "flight",
  "requested_date",
];

export function validateRebookPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return {
      accepted: false,
      error: "INVALID_PAYLOAD",
      missingFields: [...REQUIRED_FIELDS],
      receivedFields: [],
    };
  }

  const missingFields = REQUIRED_FIELDS.filter(
    (field) => typeof payload[field] !== "string" || !payload[field].trim(),
  );

  return {
    accepted: missingFields.length === 0,
    error: missingFields.length ? "MISSING_REQUIRED_FIELDS" : null,
    missingFields,
    receivedFields: Object.keys(payload).sort(),
  };
}

export function confirmationFrom(payload) {
  const input = `${payload.booking_reference}-${payload.requested_date}`;
  let hash = 7;
  for (const character of input) {
    hash = (hash * 31 + character.charCodeAt(0)) % 100000;
  }
  return `REBOOK-${String(hash).padStart(5, "0")}`;
}

export function executeRebook(payload) {
  const validation = validateRebookPayload(payload);
  if (!validation.accepted) {
    return { status: 422, body: validation };
  }

  return {
    status: 200,
    body: {
      accepted: true,
      dryRun: false,
      status: "rebooked",
      confirmation: confirmationFrom(payload),
      passenger: payload.passenger_name,
      previousFlight: payload.flight,
      newFlight: "AF1449",
      newDate: payload.requested_date,
      receivedFields: validation.receivedFields,
    },
  };
}
