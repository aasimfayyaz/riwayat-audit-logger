"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AuditValidationError: () => AuditValidationError,
  createAuditLogger: () => createAuditLogger
});
module.exports = __toCommonJS(index_exports);

// src/AuditLogger.ts
var import_uuid = require("uuid");

// src/errors.ts
var AuditValidationError = class _AuditValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuditValidationError";
    Object.setPrototypeOf(this, _AuditValidationError.prototype);
  }
};

// src/validate.ts
var VALID_INITIATOR_TYPES = ["customer", "admin", "chef", "owner", "driver", "system"];
var VALID_STATUSES = ["success", "failure", "denied", "pending"];
function validateAuditEvent(event) {
  if (!event) {
    throw new AuditValidationError("AuditEvent is required");
  }
  if (!event.initiator_type) {
    throw new AuditValidationError("initiator_type is required");
  }
  if (!VALID_INITIATOR_TYPES.includes(event.initiator_type)) {
    throw new AuditValidationError(
      `initiator_type must be one of: ${VALID_INITIATOR_TYPES.join(", ")}`
    );
  }
  if (!event.initiator_id) {
    throw new AuditValidationError("initiator_id is required");
  }
  if (!event.scope_type) {
    throw new AuditValidationError("scope_type is required");
  }
  if (event.scope_id === void 0) {
    throw new AuditValidationError("scope_id is required (can be null)");
  }
  if (!event.entity_type) {
    throw new AuditValidationError("entity_type is required");
  }
  if (event.entity_id === void 0) {
    throw new AuditValidationError("entity_id is required (can be null)");
  }
  if (!event.event_type) {
    throw new AuditValidationError("event_type is required");
  }
  if (!event.status) {
    throw new AuditValidationError("status is required");
  }
  if (!VALID_STATUSES.includes(event.status)) {
    throw new AuditValidationError(
      `status must be one of: ${VALID_STATUSES.join(", ")}`
    );
  }
  if (event.on_behalf_of_type && !VALID_INITIATOR_TYPES.includes(event.on_behalf_of_type)) {
    throw new AuditValidationError(
      `on_behalf_of_type must be one of: ${VALID_INITIATOR_TYPES.join(", ")}`
    );
  }
  if (event.on_behalf_of_type && !event.on_behalf_of_id) {
    throw new AuditValidationError("on_behalf_of_id is required when on_behalf_of_type is provided");
  }
}

// src/AuditLogger.ts
function createAuditLogger(config) {
  const { service_name, environment, enabled = true } = config;
  async function log(event) {
    if (!enabled) {
      return { status: "ok", message: "audit disabled" };
    }
    validateAuditEvent(event);
    const audit_id = (0, import_uuid.v4)();
    const created_at = (/* @__PURE__ */ new Date()).toISOString();
    const normalizedEvent = {
      ...event,
      audit_id,
      created_at,
      service_name,
      environment
    };
    console.log(JSON.stringify(normalizedEvent));
    return {
      status: "ok",
      message: "audit logged"
    };
  }
  return { log };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AuditValidationError,
  createAuditLogger
});
