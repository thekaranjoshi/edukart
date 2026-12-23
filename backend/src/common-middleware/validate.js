// Small helpers so every controller checks its input the same way.
const mongoose = require("mongoose");

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const badRequest = (message) => new HttpError(400, message);

const isId = (value) => typeof value === "string" && /^[a-f0-9]{24}$/i.test(value) && mongoose.isValidObjectId(value);

const id = (value, name = "id") => {
  if (!isId(value)) throw badRequest(`Invalid ${name}`);
  return value;
};

const text = (value, name, { max = 200, required = true } = {}) => {
  if (value === undefined || value === null || value === "") {
    if (required) throw badRequest(`${name} is required`);
    return "";
  }
  if (typeof value !== "string") throw badRequest(`Invalid ${name}`);
  const trimmed = value.trim();
  if (required && !trimmed) throw badRequest(`${name} is required`);
  if (trimmed.length > max) throw badRequest(`${name} is too long`);
  return trimmed;
};

const number = (value, name, { min = 0, max = 10000000, integer = false } = {}) => {
  const parsed = typeof value === "number" ? value : typeof value === "string" && value.trim() ? Number(value) : NaN;
  if (!Number.isFinite(parsed) || parsed < min || parsed > max || (integer && !Number.isInteger(parsed))) {
    throw badRequest(`Invalid ${name}`);
  }
  return parsed;
};

module.exports = { HttpError, badRequest, isId, id, text, number };
