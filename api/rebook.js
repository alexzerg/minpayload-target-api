import { executeRebook, validateRebookPayload } from "../lib/rebook.js";

const ALLOWED_ORIGINS = new Set([
  "https://minpayload.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function setCors(request, response) {
  const origin = request.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    response.setHeader("Access-Control-Allow-Origin", origin);
    response.setHeader("Vary", "Origin");
  }
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
}

function sendJson(response, status, body) {
  response.status(status).json(body);
}

export default function handler(request, response) {
  setCors(request, response);
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-MinPayload-Target", "synthetic-airline-v1");

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  if (request.method !== "POST") {
    sendJson(response, 405, {
      accepted: false,
      error: "METHOD_NOT_ALLOWED",
      missingFields: [],
    });
    return;
  }

  const dryRun = request.query?.dryRun === "true";
  if (dryRun) {
    const validation = validateRebookPayload(request.body);
    sendJson(response, validation.accepted ? 200 : 422, {
      ...validation,
      dryRun: true,
    });
    return;
  }

  const execution = executeRebook(request.body);
  sendJson(response, execution.status, execution.body);
}
