# MinPayload Target API

Independent synthetic airline API used to prove that MinPayload's empirically minimized payload crosses a real network boundary.

## Contract

- `POST /api/rebook?dryRun=true` validates candidate payloads without executing.
- `POST /api/rebook` executes one synthetic rebooking and returns a deterministic receipt.
- Required fields: `passenger_name`, `booking_reference`, `flight`, `requested_date`.
- Allowed browser origins are restricted to MinPayload production and local development.

The service is synthetic and never changes a real airline reservation.
