import crypto from "crypto";

export function generateBookingId() {
  return `EVT-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}
