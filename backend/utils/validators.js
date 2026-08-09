import mongoose from "mongoose";

export function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidObjectId(value) {
  return value && mongoose.Types.ObjectId.isValid(value);
}

export function isValidTimeFormat(timeStr) {
  return typeof timeStr === "string" && /^([01]?\d|2[0-3]):[0-5]\d$/.test(timeStr.trim());
}

export function isStartTimeBeforeEndTime(startTime, endTime) {
  if (!isValidTimeFormat(startTime) || !isValidTimeFormat(endTime)) return true; // fallback if soft
  const [h1, m1] = startTime.split(":").map(Number);
  const [h2, m2] = endTime.split(":").map(Number);
  return h1 < h2 || (h1 === h2 && m1 < m2);
}

export function sanitizeString(str) {
  if (typeof str !== "string") return "";
  return str.trim();
}

